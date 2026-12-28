2층의 재료. 요소에 `data-glass`를 붙이면 유리가 된다.

```html
<div data-glass>regular</div>
<div data-glass="clear" data-glass-dim>0:42 / 3:10</div>
<div data-glass-group> <button data-glass>기록</button> <button data-glass>저장</button> </div>
```

| 속성 | 뜻 |
|---|---|
| `data-glass` | regular. 아래를 흐리고 가장자리에서 휜다 |
| `data-glass="clear"` | 사진과 영상 위. 거의 흐리지 않는다 |
| `data-glass="lens"` | `data-held`가 있는 동안에만 유리. 손잡이에 쓴다 |
| `data-glass="wakes"` | 부모 무리(`data-glass-group`)에 초점이 있거나 `data-held`가 있는 동안에만 유리. 입력칸에 쓴다 |
| `data-glass-size="lg"`, `"md"` | 두꺼운 유리. 메뉴와 창은 `lg`, 툴팁은 `md` |
| `data-glass-group` | 부모에 붙인다. 안의 유리를 함께 그리고, 가까우면 붙인다. 여덟 개까지 |
| `data-glass-dim` | clear 아래에 `glass-dim`을 깐다 |
| `data-glass-stays` | 아래가 어두워져도 테마를 바꾸지 않는다 |

`--glass-body`로 몸의 색을, `--glass-behind`와 `--glass-behind-blur`로 아래에 깔린 막을 알려 준다.

그림이 바뀌었는데 DOM은 그대로라면(캔버스에 다시 그렸을 때) `IndexingDog.glass.refresh()`를 부른다. `<html data-glass-off>`면 WebGL을 켜지 않고 스타일 시트로만 그린다.

## 지킬 것

- 떠 있는 조작부에만 쓴다. 카드, 표, 차트에는 쓰지 않는다.
- 유리 안에 유리를 넣지 않는다. 안쪽 면은 `glass-fill`이다. 쓰고 있는 입력칸만 예외다.
- 다른 서버의 그림은 읽을 수 없어서 유리 안에서 회색 면으로 보인다. CORS를 허용하거나 같은 서버에 둔다.
- iframe과 배경 그림(`background-image`)은 유리 안에 비치지 않는다.

페이지는 자기 화소를 읽을 수 없다. 그래서 아래에 있는 요소를 목록으로 읽어 캔버스에 다시 그리고, 그것을 WebGL 2로 휜다. 바뀐 것이 없으면 아무것도 돌지 않고, 3초 뒤에는 WebGL 자리도 돌려준다.
