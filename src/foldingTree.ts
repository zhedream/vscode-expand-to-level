import * as vscode from 'vscode';
import { FoldingRangeNode, FoldingRangeTree } from './types';

/**
 * 将扁平的折叠范围数组构建为树结构
 */
export function buildFoldingTree(ranges: vscode.FoldingRange[]): FoldingRangeTree {
  // 按起始行排序，相同起始行按结束行降序（大范围优先）
  const sorted = [...ranges].sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    return b.end - a.end;
  });

  const roots: FoldingRangeNode[] = [];
  const stack: FoldingRangeNode[] = [];

  for (const range of sorted) {
    const node: FoldingRangeNode = {
      range,
      children: [],
      depth: 0
    };

    // 弹出不再是祖先的节点
    while (stack.length > 0 && stack[stack.length - 1].range.end < range.start) {
      stack.pop();
    }

    if (stack.length === 0) {
      node.depth = 0;
      roots.push(node);
    } else {
      const parent = stack[stack.length - 1];
      node.depth = parent.depth + 1;
      parent.children.push(node);
    }

    stack.push(node);
  }

  return { roots };
}

/**
 * 查找包含指定行的最深节点
 */
export function findContainingNode(
  tree: FoldingRangeTree,
  line: number
): FoldingRangeNode | null {
  function search(nodes: FoldingRangeNode[]): FoldingRangeNode | null {
    for (const node of nodes) {
      if (line >= node.range.start && line <= node.range.end) {
        const deeper = search(node.children);
        return deeper || node;
      }
    }
    return null;
  }

  return search(tree.roots);
}

/**
 * 收集上下文节点内所有子节点
 */
export function collectAllDescendants(contextNode: FoldingRangeNode): FoldingRangeNode[] {
  const result: FoldingRangeNode[] = [];

  function traverse(node: FoldingRangeNode) {
    result.push(node);
    for (const child of node.children) {
      traverse(child);
    }
  }

  for (const child of contextNode.children) {
    traverse(child);
  }

  return result;
}

/**
 * 按相对深度分组收集节点
 */
export function groupByRelativeDepth(
  contextNode: FoldingRangeNode
): Map<number, FoldingRangeNode[]> {
  const groups = new Map<number, FoldingRangeNode[]>();
  const contextDepth = contextNode.depth;

  function traverse(node: FoldingRangeNode) {
    const relativeDepth = node.depth - contextDepth;
    if (!groups.has(relativeDepth)) {
      groups.set(relativeDepth, []);
    }
    groups.get(relativeDepth)!.push(node);

    for (const child of node.children) {
      traverse(child);
    }
  }

  for (const child of contextNode.children) {
    traverse(child);
  }

  return groups;
}
