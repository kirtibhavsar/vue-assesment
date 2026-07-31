const express = require('express');
const app = express();
const PORT = 3000;
const cors = require('cors');
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello, Express is running in VS Code!');
});

const accountTypeData = [
  { name: "Retail Banking", description: "Services for individual consumers including savings and loans", parent: "" },
  { name: "Savings Accounts", description: "Standard personal savings accounts with interest", parent: "Retail Banking" },
  { name: "Checking Accounts", description: "Everyday transaction and debit card accounts", parent: "Retail Banking" },
  { name: "Personal Loans", description: "Unsecured personal loans for varied expenses", parent: "Retail Banking" },
  { name: "Standard Savings", description: "Basic tiered-interest savings account", parent: "Savings Accounts" },
  { name: "High-Yield Savings", description: "Online-focused savings account with a higher APY", parent: "Savings Accounts" },
  { name: "Student Savings", description: "Zero-fee savings account tailored for students", parent: "Savings Accounts" }
];

function buildTree(data) {
    const tree = {};
    const rootNodes = [];
    data.forEach(item => {
        tree[item.name] = { ...item, children: [] };
    });
    data.forEach(item => {
        if (!item.parent || item.parent === "") {
            rootNodes.push(tree[item.name]);
        } else {
            tree[item.parent].children.push(tree[item.name]);
        }
    });
    return rootNodes;
}

app.get('/api/graph', (req, res) => {
    //res.json(accountTypeData);
    const treeData = buildTree(accountTypeData);
    res.json(treeData);

});

app.listen(PORT, () => {
    console.log(`Server is successfully running on http://localhost:${PORT}`);
});