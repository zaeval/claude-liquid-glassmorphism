누르거나 뺄 수 있는 낱말. 거르기와 태그에 쓴다.

```js
Chip('켜짐', { chosen: true, onclick })
Chip('Chrome', { onremove })
Chip('+ 값', { adds: true, onclick })
```

`chosen`을 주면 누르는 칩, `onremove`를 주면 뺄 수 있는 칩, `adds`면 더하는 칩.

## 지킬 것

- 한 줄에서 고르는 칩과 빼는 칩을 섞지 않는다.
- 상태만 보여 줄 때는 `Badge`.
