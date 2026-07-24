const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();

app.use(express.json());

app.use(express.static("public"));


// Search + Filter + Pagination API
app.get("/api/products", (req, res) => {

    const search = req.query.search || "";
    const category = req.query.category || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    const offset = (page - 1) * limit;


    let query = `
        SELECT * FROM products
        WHERE name LIKE ?
    `;

    let params = [`%${search}%`];


    if (category) {
        query += " AND category = ?";
        params.push(category);
    }


    query += " LIMIT ? OFFSET ?";

    params.push(limit);
    params.push(offset);


    db.all(query, params, (err, rows) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }


        let countQuery = `
            SELECT COUNT(*) AS total 
            FROM products
            WHERE name LIKE ?
        `;

        let countParams = [`%${search}%`];


        if (category) {
            countQuery += " AND category = ?";
            countParams.push(category);
        }


        db.get(countQuery, countParams, (err, result) => {

            res.json({
                products: rows,
                total: result.total,
                page: page,
                totalPages: Math.ceil(result.total / limit)
            });

        });

    });

});


// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});