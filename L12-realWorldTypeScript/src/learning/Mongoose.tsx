import { Schema, model, type InferSchemaType } from "mongoose";

const productSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
});
export type Product = InferSchemaType<typeof productSchema>;
export const ProductModel = model("Product", productSchema);
const items = await ProductModel.find({ stock: { $gt: 0 } });   // this is a Mongoose query that retrieves all products whose stock is greater than zero.
// You can also write an interface IProduct and pass it as a generic: new Schema<IProduct>({...}). Inferring from the schema avoids duplicating the shape.