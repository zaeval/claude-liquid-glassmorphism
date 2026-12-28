# 로고

- `indexing-dog.svg`: 개의 옆얼굴. 한 색이고 24×24 칸에 그렸다. `<img>`로 넣으면 기기의 밝기 설정을 따라 검정이나 흰색이 된다. 화면의 테마가 기기와 다를 수 있는 곳에서는 `IndexingDog.Mark()`로 SVG를 본문에 넣는다. 색은 `ink`나 `accent` 하나다. 이름 옆에서는 `accent`, 최소 20px. 유리로 만들지 않는다.
- `indexing-dog-name.svg`: 이름을 그린 글자. 서체로 쓴 것이 아니라 이 이름만을 위해 그렸다. 글자 안의 구멍은 개의 눈처럼 기울고, 마지막 g는 꼬리가 되어 `dog`를 받친다. 최소 높이 16px. 자간을 바꾸거나, 다른 서체로 다시 쓰거나, 대문자로 쓰지 않는다.
- `indexing-dog-logo.svg`: 둘을 나란히 놓은 것. 화면에서는 `IndexingDog.Logo()`를 쓴다. 개는 `accent`, 이름은 `ink`다.
