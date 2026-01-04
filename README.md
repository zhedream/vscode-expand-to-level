# Expand to Level

JetBrains 风格的"展开到级别"功能，以光标所在代码块为作用域进行折叠/展开操作。

## 功能特性

与 VSCode 内置的 `Fold Level X` 命令不同，本扩展：

- **局部作用域**：仅影响光标所在的代码块，不会影响其他代码块
- **相对深度**：按相对于当前代码块的深度进行折叠，而非全局绝对深度

### 示例

```javascript
function outer() {           // 光标在这里，相对级别 0
  function inner1() {        // 相对级别 1
    if (condition) {         // 相对级别 2
      for (let i...) {       // 相对级别 3
      }
    }
  }
  function inner2() {        // 相对级别 1
    // ...
  }
}

function other() {           // 不受影响
  // ...
}
```

当光标在 `outer` 函数内时，按 `Ctrl+NumPad2`：
- `inner1` 和 `inner2` 展开（级别 1）
- `if` 块展开（级别 2）
- `for` 块折叠（级别 3，超过目标级别）
- `other` 函数不受影响

## 快捷键

| 命令 | Windows | Mac |
|------|---------|-----|
| 展开到级别 1 | `Ctrl+NumPad1` | `Cmd+NumPad1` |
| 展开到级别 2 | `Ctrl+NumPad2` | `Cmd+NumPad2` |
| 展开到级别 3 | `Ctrl+NumPad3` | `Cmd+NumPad3` |
| 展开到级别 4 | `Ctrl+NumPad4` | `Cmd+NumPad4` |
| 展开到级别 5 | `Ctrl+NumPad5` | `Cmd+NumPad5` |

## 命令

- `Expand to Level: Level 1` - 展开到级别 1
- `Expand to Level: Level 2` - 展开到级别 2
- `Expand to Level: Level 3` - 展开到级别 3
- `Expand to Level: Level 4` - 展开到级别 4
- `Expand to Level: Level 5` - 展开到级别 5

## 开发

```bash

# 生成基础代码
pnpm install -g yo generator-code
yo code

# 安装依赖
pnpm install

# 编译
pnpm run compile

# 监听模式
pnpm run watch

# 打包 vsix
vsce package
```

按 `F5` 启动调试。

## License

MIT
