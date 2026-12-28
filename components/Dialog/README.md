페이지 위에 뜨는 창. 뒤에 막을 덮지 않는다. 페이지에 있는 것이 하나씩 흐려졌다가, 창이 닫히면 하나씩 또렷해진다.

```js
Dialog('대시보드에 넣기', close => h('div.stack', Field('이름', h('input')), h('div.row.end', h('button', { onclick: close }, '취소'), h('button.primary', { onclick: save }, '넣기'))), { from: button })
Confirm('플래그를 지울까요?', '앱에서 이 키는 늘 꺼짐으로 읽힙니다.', '지우기', work, { from: button })
```

내용은 요소이거나, 닫는 함수를 받는 함수다. `from`을 주면 그 버튼에서 자라나고 그리로 돌아간다. `wide`는 860px, `keep`은 바깥을 눌러도 닫히지 않는다. 내용에 입력칸이 있으면 첫 칸에 초점이 간다.

## 지킬 것

- 한 번에 하나만 연다.
- 주 버튼은 오른쪽 끝, 이름은 일어날 일.
- 읽기만 할 것은 창이 아니라 페이지에 둔다.
- 뒤를 흐리는 정도는 `glass-blur-veil`로만 바꾼다. 어두운 막을 더하지 않는다.
- 직접 만든 창이라면 `const sharpen = Dialog.soften(() => [...document.body.children])`로 흐리고, 닫을 때 `sharpen()`을 부른다.
