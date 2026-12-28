차트에서 포인터 옆에 뜨는 숫자.

```js
Tooltip(e.clientX, e.clientY, '12/21', [{ name: '방문', value: '652', color: 'var(--s1)' }])
Tooltip.hide()
```

창의 좌표, 제목, `{ name, value, color, faint }`의 목록. 차트 컴포넌트는 스스로 부른다.

## 지킬 것

- 값은 차트에 적힌 것과 같은 모양으로 적는다.
- 포인터가 있어야만 아는 것을 여기에만 두지 않는다. 표나 이름으로도 읽을 수 있어야 한다.
