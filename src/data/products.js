// 가상 상품 데이터: 상품 정보는 이 목록 한 곳에서만 고친다
// image 는 public/images/temp 안의 파일 이름
const products = [
  { id: 1, name: '수납 바구니', category: '수납', price: 2000, image: 'temp-basket.svg' },
  { id: 2, name: '머그컵', category: '주방', price: 3000, image: 'temp-mug.svg' },
  { id: 3, name: '스프링 노트', category: '문구', price: 1000, image: 'temp-notebook.svg' },
  { id: 4, name: '밀폐용기 3종', category: '주방', price: 5000, image: 'temp-container.svg' },
  { id: 5, name: '극세사 수건', category: '욕실', price: 3000, image: 'temp-towel.svg' },
  { id: 6, name: '칫솔 걸이', category: '욕실', price: 1000, image: 'temp-toothbrush-holder.svg' },
]

export default products
