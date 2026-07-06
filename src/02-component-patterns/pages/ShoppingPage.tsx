import { ProductCard, ProductButtons, ProductImage, ProductTitle } from '../components/index'

const product = {
  id: "1",
  title: "Coffe Mug - Card",
  img: '/coffee-mug.png'
}

export const ShoppingPage = () => {

  return (
    <div>
      <h1>Shopping Store</h1>
      <hr />

      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }} >

        <ProductCard product={ product }>
          <ProductCard.Image />
          <ProductCard.Title title={'Cafe'} />
          <ProductCard.Buttons />
        </ProductCard>

        <ProductCard product={ product }>
          <ProductImage />
          <ProductTitle />
          <ProductButtons />
        </ProductCard>

      </div>
    </div>
  )
}
