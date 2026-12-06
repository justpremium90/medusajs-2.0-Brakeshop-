import LinkArrow from "@modules/common/icons/link-arrow"
import { T } from "@lib/i18n/client"
import { getCategoryByHandle } from "@lib/data/categories"
import { HttpTypes } from "@medusajs/types"
import { getProductsList } from "@lib/data/products"
import ProductPreview from "@modules/products/components/product-preview"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const HomeCategoryProducts = async ({
  region,
  countryCode,
  handle,
  title,
}: {
  region: HttpTypes.StoreRegion
  countryCode: string
  handle: string
  title: string
}) => {
  const {
    product_categories: [category],
  } = await getCategoryByHandle([handle])
  if (!category) return null

  const {
    response: { products },
  } = await getProductsList({
    countryCode,
    queryParams: { limit: 3, category_id: [category.id] },
  })

  return (
    <section className="garden-curated">
      <div className="garden-collection-width">
        <div className="garden-curated-heading">
          <h2 className="garden-curated-title">
            <T>{title}</T>
          </h2>
          <LocalizedClientLink
            href={`/categories/${handle}`}
            className="garden-collection-link"
          >
            <T>Tümünü Gör</T>
            <LinkArrow />
          </LocalizedClientLink>
        </div>
        {products.length > 0 && (
          <ul className="garden-product-grid">
            {products.map((product) => (
              <li key={product.id} className="min-w-0">
                <ProductPreview
                  product={product}
                  region={region}
                  displayStyle="performance"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default HomeCategoryProducts
