import express from 'express';
import clientDb from '../db/conn.mjs';

export async function createUser(req, res) {
    try {
        const email=req.body.email;
        const name=req.body.name;
        console.log(req.body);
        const user = { email, name, createdAt: Date.now().toString() }
        const result = await clientDb.collection("users").insertOne(user);
        return res.status(200).json(result);
    } catch (e) {
        console.error(e);
        return res.status(500).json(e);
    }
}