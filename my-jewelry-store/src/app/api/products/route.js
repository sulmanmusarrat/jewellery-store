// app/api/products/route.js
import { products } from "../../lib/products";

export async function GET() {
  return new Response(JSON.stringify({ products }), {
    headers: { "Content-Type": "application/json" }
  });
}
