대시보드의 한 칸. 차트나 목록 하나를 담는다.

```js
h('div.board', Tile('방문', '전체 횟수 · 최근 14일', Chart({ … }), { wide: 6, high: 4, onmore: button => Menu(button, items) }))
```

제목, 설명, 내용. `wide`는 열두 칸 가운데 몇 칸, `high`는 64px 몇 줄. `more`는 아래가 더 있다는 글이다.

## 지킬 것

- `.board` 안에 둔다.
- 한 타일에 질문 하나.
- 내용이 넘치면 타일 안에서 스크롤하고 `more`를 적는다.
