이름이 붙은 입력칸. 쉴 때는 종이, 쓰는 동안은 유리다.

```js
Field('이름', h('input', { value: '방문과 결제' }))
Field('간격', Select(1, [[1, '일별'], [2, '주별']], onchange), '차트의 한 칸')
Field('검색', Input({ type: 'search', placeholder: '키·이름 검색', clear: true, oninput }))
Field('초대할 사람', Input({ type: 'email', pieces: [h('button', '보기만'), h('button.primary', { onclick: invite }, '초대')] }))
```

이름, 조작할 요소, 도움말. `input`, `select`, `textarea`를 그대로 주면 알아서 감싼다. 칸 안에 버튼을 두려면 `Input`에 `pieces`로, 지우는 버튼은 `clear`로 준다. 다른 요소를 감쌀 때는 `Well(요소, ...버튼)`이다.

쓰는 동안 칸과 버튼은 따로 떨어진 유리 방울이 되고, `glass-merge`만큼 가까워서 가는 목으로 이어진다. 나가면 다시 한 장의 종이다. 미리 보기로 고정하려면 `.well`에 `data-held`를 준다.

잘못된 값이면 요소에 `aria-invalid="true"`를 주고 도움말에 고치는 법을 적는다.

## 지킬 것

- 칸 안의 버튼은 둘까지, 그 칸의 값에 하는 일만.
- 이름을 빼고 자리 글자(placeholder)만 두지 않는다.
- 오류는 칸 바로 아래에, `bad`로, 고치는 법까지.
- 칸의 너비는 들어갈 값의 길이를 따른다.
