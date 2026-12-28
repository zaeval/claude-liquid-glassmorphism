찾아서 고르는 긴 목록.

```js
Picker(button, { hint: '이벤트 검색', options: [{ value, label: '$pageview', note: '페이지 조회', group: '자주 쓰는 이벤트' }], onpick: (value, option) => {} })
```

`options`의 `label`과 `note`에서 찾는다. `group`이 바뀌는 자리에 묶음 이름이 나온다. 목록은 부르는 쪽이 순서대로 준다.

## 지킬 것

- 자주 쓰는 것을 먼저 준다.
- `note`에는 뜻이나 횟수를 적는다. 같은 이름을 구별하게 한다.
- 일곱 개 이하면 `Select`나 `Menu`가 낫다.
