import * as vscode from 'vscode';
import { buildFoldingTree, findContainingNode, groupByRelativeDepth } from './foldingTree';

/**
 * 展开到指定的相对级别
 */
export async function expandToLevel(level: number): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    return;
  }

  const document = editor.document;
  const cursorLine = editor.selection.active.line;

  // 1. 获取所有折叠范围
  const ranges = await vscode.commands.executeCommand<vscode.FoldingRange[]>(
    'vscode.executeFoldingRangeProvider',
    document.uri
  );

  if (!ranges || ranges.length === 0) {
    return;
  }

  // 2. 构建折叠树
  const tree = buildFoldingTree(ranges);

  // 3. 找到光标所在的代码块
  const contextNode = findContainingNode(tree, cursorLine);
  if (!contextNode) {
    return;
  }

  // 4. 按相对深度分组
  const groups = groupByRelativeDepth(contextNode);

  // 5. 收集需要展开的行（相对深度 1 到 level-1）
  const toUnfold: number[] = [];
  for (let d = 1; d < level; d++) {
    const nodes = groups.get(d);
    if (nodes) {
      toUnfold.push(...nodes.map(n => n.range.start));
    }
  }

  // 6. 收集需要折叠的行（相对深度 >= level）
  const toFold: number[] = [];
  const levelNodes = groups.get(level);
  if (levelNodes) {
    toFold.push(...levelNodes.map(n => n.range.start));
  }

  // 7. 执行操作
  // 先展开上层（深度 1 到 level-1）
  if (toUnfold.length > 0) {
    await vscode.commands.executeCommand('editor.unfold', {
      selectionLines: toUnfold
    });
  }

  // 先展开目标层（避免已折叠时 fold 命令会折叠父级的问题）
  if (toFold.length > 0) {
    await vscode.commands.executeCommand('editor.unfold', {
      selectionLines: toFold
    });
  }

  // 再折叠目标层
  if (toFold.length > 0) {
    await vscode.commands.executeCommand('editor.fold', {
      selectionLines: toFold
    });
  }
}
