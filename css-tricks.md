# CSS Tricks

记录开发中遇到的 CSS 知识点和常见问题。

---

## margin: auto 居中

**问题**：为什么设置了 `margin-left: auto; margin-right: auto;` 但元素没有居中？

**原因**：`margin: auto` 居中只对**有固定宽度的块级元素**生效。浏览器计算剩余空间后，将左右 margin 均分，实现居中。

**常见错误**：
- 把 `margin: auto` 设置在了父元素（如 `body`）上，但父元素默认宽度 100%，没有剩余空间
- 忘了给目标元素设置 `width`

**正确做法**：

```css
/* ❌ 错误：body 宽度 100%，margin:auto 无效 */
body {
    margin-left: auto;
    margin-right: auto;
}

/* ✅ 正确：在需要居中的元素上设置 margin: auto + 固定宽度 */
.centered-box {
    width: 550px;
    margin: 0 auto;
}
```

**相关场景**：
- **块级元素居中**（div 本身居中）：`margin: 0 auto` + 固定 `width`
- **文字/行内元素居中**（div 里面的内容居中）：`text-align: center`
- 两者互不影响！div 居中了 ≠ 文字居中了，需要分别设置
- ⚠️ `<input>`、`<span>` 等元素默认是 inline/inline-block，`margin: auto` 无效，需要先 `display: block`

---

## margin collapsing（外边距折叠）

**问题**：子元素设置了 `margin-top`，但 margin 却作用在了父元素上，父元素被一起推下去。

**原因**：父元素没有任何阻隔（border、padding、overflow）时，子元素的 margin 会"穿透"父元素，与父元素的 margin 合并。这叫 **margin collapsing**。

```html
<div id="head">          <!-- 没有 padding/border/overflow -->
    <div id="title">     <!-- margin-top: 33px -->
    </div>
</div>
```

**修复方法（任选一种）**：

```css
/* 方法 1：给父元素加 overflow（最常用） */
#head {
    overflow: auto;  /* 或 overflow: hidden */
}

/* 方法 2：给父元素加 padding-top */
#head {
    padding-top: 1px;
}

/* 方法 3：给父元素加 border-top */
#head {
    border-top: 1px solid transparent;
}

/* 方法 4：父元素用 flex 布局 */
#head {
    display: flex;
    flex-direction: column;
}
```

**核心原理**：在父元素和子元素之间建立一道"屏障"，阻止 margin 穿透。

---
