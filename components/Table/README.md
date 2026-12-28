줄로 읽는 목록.

```js
Table([{ label: '키', cell: r => [h('b', r.key), h('small', r.name)] }, { label: '바뀐 때', right: true, cell: r => r.when }], rows, { onrow: open })
```

열의 목록과 줄의 목록. `cell`은 글이나 요소를 돌려준다. `onrow`가 있으면 줄 전체를 누를 수 있다. 줄이 없으면 `empty`의 글이 나온다.

## 지킬 것

- 숫자와 때는 `right`.
- 세로줄과 줄무늬를 넣지 않는다.
- 첫 열에 이름, 그 아래 `small`로 설명.
