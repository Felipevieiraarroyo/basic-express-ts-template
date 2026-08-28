import type { Request, Response } from "express";
import * as CustomerModel from "../models/customer.model.js";

// GET /api/customers
export async function getCustomers(req: Request, res: Response) {
  /*#swagger.tags = ['Customers']
    #swagger.summary = 'Retorna todos os clientes' */

  try {
    const customers = await CustomerModel.getAllCustomers();

    res.json(customers);
  } catch (error) {
    console.error("Erro ao buscar clientes:", error);

    res.status(500).json({
      error: "Erro interno do servidor"
    });
  }
}

// GET /api/customers/:id
export async function getCustomer(req: Request, res: Response) {
  /*#swagger.tags = ['Customers']
    #swagger.summary = 'Retorna um cliente pelo ID' */

  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        error: "ID inválido ou não fornecido"
      });
    }

    const customer = await CustomerModel.getCustomerById(id);

    if (!customer) {
      return res.status(404).json({
        error: "Cliente não encontrado"
      });
    }

    res.json(customer);
  } catch (error) {
    console.error("Erro ao buscar cliente:", error);

    res.status(500).json({
      error: "Erro interno do servidor"
    });
  }
}

// POST /api/customers
export async function createCustomer(req: Request, res: Response) {
  /*#swagger.tags = ['Customers']
    #swagger.summary = 'Cria um novo cliente' */

  try {
    const { nombre, email, phone_number } = req.body;

    const newCustomer = await CustomerModel.insertCustomer(
      nombre,
      email,
      phone_number
    );

    res.status(201).json(newCustomer);
  } catch (error) {
    console.error("Erro ao criar cliente:", error);

    res.status(500).json({
      error: "Erro interno do servidor"
    });
  }
}

// PUT /api/customers/:id
export async function updateCustomer(req: Request, res: Response) {
  /*#swagger.tags = ['Customers']
    #swagger.summary = 'Atualiza um cliente existente' */

  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        error: "ID inválido ou não fornecido"
      });
    }

    const { nombre, email, phone_number } = req.body;

    const updatedCustomer = await CustomerModel.updateCustomer(
      id,
      nombre,
      email,
      phone_number
    );

    if (!updatedCustomer) {
      return res.status(404).json({
        error: "Cliente não encontrado"
      });
    }

    res.json(updatedCustomer);
  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);

    res.status(500).json({
      error: "Erro interno do servidor"
    });
  }
}