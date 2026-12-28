버튼에서 자라나는 할 일의 목록.

```js
Menu(button, [{ label: '이름 바꾸기', run }, { group: '알림' }, { label: '매일 아침 받기', chosen: true }, { label: '지우기', danger: true, run }])
```

연 버튼과 항목의 목록을 준다. 항목은 `{ label, run, danger, chosen }`이나 묶음 이름 `{ group }`. 돌려받은 함수로 닫는다. `Menu.entries(items)`는 유리 없이 목록만 만든다.

## 지킬 것

- 지우는 일은 맨 아래.
- 되돌릴 수 없는 일은 바로 하지 말고 `Confirm`을 연다.
- 여덟 개를 넘으면 `Picker`를 쓴다.

위아래 화살표로 움직이고 Escape로 닫힌다. 닫히면 초점이 버튼으로 돌아간다.
