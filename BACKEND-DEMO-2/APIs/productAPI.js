import Express from 'express';
import { ProductModel } from '../Models/ProductModel.js';
export const productApp = Express.Router();

// Product API Routes
// 1. post  /  products
// 2. get  / products
// 3. get / products/:id
// 4. put  / products/:id

productApp.get('/products', async (req, res) => {
    const products = await ProductModel.find({}, { "username": 1, "age": 1, "-id": 0 });
    res.status(200).json({ message: "products", payload: products });
});

productApp.post('/products', async (req, res) => {
    let newproduct = req.body;
    let newproductDoc = new ProductModel(newproduct);
    await newproductDoc.save();
    res.status(201).json({ message: "Product Created", payload: newproductDoc });
});

productApp.get('/products/:id', async (req, res) => {
    let objId = req.params.id;
    let productObj = await ProductModel.findById(objId);
    res.status(200).json({ message: "product", payload: productObj });
});

productApp.put('/products/:id', async (req, res) => {
    let objId = req.params.id;
    let modifiedproduct = req.body;
    let found = await ProductModel.findByIdAndUpdate(objId, { $set: { ...modifiedproduct } }, { new: true });
    res.status(200).json({ message: "Product Updated", payload: found });
});

