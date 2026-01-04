import * as vscode from 'vscode';

export interface FoldingRangeNode {
  range: vscode.FoldingRange;
  children: FoldingRangeNode[];
  depth: number;
}

export interface FoldingRangeTree {
  roots: FoldingRangeNode[];
}
