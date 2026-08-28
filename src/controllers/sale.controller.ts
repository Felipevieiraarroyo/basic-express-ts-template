import type { Request, Response } from "express";
import * as SaleModel from "../models/sale.model.js";

// GET /api/sales
export async function getSales(req: Request, res: Response) {
  /*#swagger.tags = ['Sales']
    #swagger.summary = 'Retorna todas as vendas com nome do cliente' */

  try {
    const sales = await SaleModel.getAllSales();

    res.json(sales);
  } catch (error) {
    console.error("Erro ao buscar vendas:", error);

    res.status(500).json({
      error: "Erro interno do servidor"
    });
  }
}

// GET /api/sales/:id
export async function getSale(req: Request, res: Response) {
  /*#swagger.tags = ['Sales']
    #swagger.summary = 'Retorna uma venda por id' */

  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        error: "ID inválido ou não fornecido"
      });
    }

    const sale = await SaleModel.getSaleById(id);

    if (!sale) {
      return res.status(404).json({
        error: "Venda não encontrada"
      });
    }

    res.json(sale);
  } catch (error) {
    console.error("Erro ao buscar venda:", error);

    res.status(500).json({
      error: "Erro interno do servidor"
    });
  }
}

// POST /api/sales
export async function createSale(req: Request, res: Response) {
  /*#swagger.tags = ['Sales']
    #swagger.summary = 'Cria uma nova venda' */

  try {
    const { id_customrs, id_products } = req.body;

    const newSale = await SaleModel.insertSale(
      id_customrs,
      id_products
    );

    res.status(201).json(newSale);
  } catch (error) {
    console.error("Erro ao criar venda:", error);

    res.status(500).json({
      error: "Erro interno do servidor"
    });
  }
}