"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userServices = void 0;
const db_1 = require("../../config/db");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const createuser = async (name, email, password, phone, role) => {
    const haspass = await bcryptjs_1.default.hash(password, 10);
    const result = await db_1.pool.query(`
        INSERT INTO users(name,email,password,phone,role) VALUES($1,$2,$3,$4,$5) RETURNING *
         `, [name, email, haspass, phone, role]);
    return result;
};
const getAllUser = async () => {
    const result = await db_1.pool.query(`
      SELECT * FROM users
      `);
    return result;
};
const getSingelUser = async (id) => {
    const result = await db_1.pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
    return result;
};
const updateUser = async (name, email, phone, role, id) => {
    const result = await db_1.pool.query(`
        UPDATE users SET name=$1,email=$2,
        phone=$3, role=$4
        WHERE id=$5 RETURNING *`, [name, email, phone, role, id]);
    return result;
};
const getUserByEmail = async (email) => {
    const result = await db_1.pool.query(`SELECT * FROM users WHERE email= $1`, [email]);
    return result;
};
const deleteUser = async (id) => {
    const result = await db_1.pool.query(`DELETE  FROM users WHERE id = $1`, [id]);
    return result;
};
exports.userServices = {
    getAllUser,
    createuser,
    getSingelUser,
    updateUser,
    deleteUser,
    getUserByEmail
};
