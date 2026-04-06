import { Router } from "express";
const routes = Router();
import categoriaRoutes from "./categoriaRoutes.js";

routes.use('/categorias', categoriaRoutes);
routes.use('/produto', produtosRoutes);

export default routes;