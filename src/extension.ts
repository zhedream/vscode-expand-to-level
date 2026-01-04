import * as vscode from 'vscode';
import { expandToLevel } from './commands';

export function activate(context: vscode.ExtensionContext) {
  for (let level = 1; level <= 5; level++) {
    const disposable = vscode.commands.registerCommand(
      `expandToLevel.level${level}`,
      () => expandToLevel(level)
    );
    context.subscriptions.push(disposable);
  }
}

export function deactivate() {}
