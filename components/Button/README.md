일어날 일을 말하는 버튼. 종이 위의 것과 떠 있는 유리가 있다.

```js
Button('저장', { kind: 'primary', onclick })
Toolbar(Button('기록', { floats: true }), Button('인사이트 추가', { floats: true, kind: 'primary' }))
```

`kind`는 `primary`, `danger`, `quiet`. `floats`면 유리, `small`이면 `control-sm`, `icon`이면 정사각이고 `name`으로 읽을 이름을 준다. 나머지는 그대로 `<button>`에 붙는다.

## 지킬 것

- `primary`는 한 화면에 하나.
- 카드와 표 안에서는 종이 버튼, 페이지 위에 떠 있으면 유리 버튼.
- 떠 있는 버튼이 둘 이상이면 `Toolbar`에 넣는다. 그래야 누를 때 서로 붙는다.
- 종이 위의 `danger`는 테두리, 유리 위의 `danger`는 채운 면이다.
- 아이콘만 있는 버튼에는 `name`을 반드시 준다.
