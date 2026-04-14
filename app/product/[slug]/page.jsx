import { fetchProductBySlug } from "@/lib/api";
import ProductContent from "./ProductContent";

export default async function ProductPage({ params }) {
  console.log("Product page");
  const { slug } =  params;

  const { success, data } = await fetchProductBySlug(slug);
  console.log("Products fetched:", data);
  const product = success && data?.length > 0 ? data[0] : null;
  console.log("Slug:", slug);

  if (!product) {
    return (
      <div className="text-center mt-20 text-xl text-red-600">
        Oops! Product not found.
      </div>
    );
  }

  return (
    <>
      <ProductContent product={product}/>
    </>
  );
}
