import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// ==========================================
// 1. DATA STRUCTURES & IN-MEMORY STORAGE
// ==========================================
type MenuCategory = "Food" | "Beverage" | "Snack";

interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  stock: number;
}

interface TransactionItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  subtotal: number;
}

const menuItems: MenuItem[] = [
  { id: "M001", name: "Nasi Goreng", category: "Food", price: 15000, stock: 20 },
  { id: "M002", name: "Es Teh Manis", category: "Beverage", price: 5000, stock: 35 },
  { id: "M003", name: "Pisang Goreng", category: "Snack", price: 8000, stock: 15 },
];

const rl = readline.createInterface({ input, output });

// ==========================================
// 2. HELPER & VALIDATION FUNCTIONS
// ==========================================
function isValidCategory(category: string): category is MenuCategory {
  return category === "Food" || category === "Beverage" || category === "Snack";
}

function generateNextId(): string {
  if (menuItems.length === 0) {
    return "M001";
  }
  const numericIds = menuItems.map(
    (item) => parseInt(item.id.replace("M", ""), 10) || 0
  );
  const maxId = Math.max(...numericIds);
  return `M${String(maxId + 1).padStart(3, "0")}`;
}

function displayMainMenu(): void {
  console.log("\n========================================");
  console.log("  CANTEEN CASHIER CONSOLE APP (v1.1)");
  console.log("========================================");
  console.log("1. Add New Menu Item (Create)");
  console.log("2. View All Menu Items (Read)");
  console.log("3. Update Menu Item (Update)");
  console.log("4. Delete Menu Item (Delete)");
  console.log("5. Search Menu Items (Search)");
  console.log("6. Process Transaction (Cashier)");
  console.log("0. Exit Application");
  console.log("========================================");
}

// ==========================================
// 3. CRUD, SEARCH & TRANSACTION FEATURES
// ==========================================

// [CREATE] Add new menu item with defensive input validation & auto ID
async function createMenuItem(): Promise<void> {
  console.log("\n--- ADD NEW MENU ITEM ---");

  const name = (await rl.question("Enter item name: ")).trim();
  if (!name) {
    console.log("❌ Error: Item name cannot be empty.");
    return;
  }

  const categoryInput = (
    await rl.question("Enter category (Food / Beverage / Snack): ")
  ).trim();
  if (!isValidCategory(categoryInput)) {
    console.log("❌ Error: Invalid category. Choose Food, Beverage, or Snack.");
    return;
  }

  const priceInput = (await rl.question("Enter price (Rp): ")).trim();
  const price = Number(priceInput);
  if (!priceInput || Number.isNaN(price) || price <= 0) {
    console.log("❌ Error: Price must be a valid number greater than 0.");
    return;
  }

  const stockInput = (await rl.question("Enter initial stock: ")).trim();
  const stock = Number(stockInput);
  if (!stockInput || Number.isNaN(stock) || !Number.isInteger(stock) || stock < 0) {
    console.log("❌ Error: Stock must be a non-negative whole number.");
    return;
  }

  const newItem: MenuItem = {
    id: generateNextId(),
    name,
    category: categoryInput,
    price,
    stock,
  };

  menuItems.push(newItem);
  console.log(`✅ Success! Item '${newItem.name}' added with ID ${newItem.id}.`);
}

// [READ] Display all items in a formatted table + optional single-item detail lookup by ID
async function readAllMenuItems(): Promise<void> {
  console.log("\n--- CANTEEN MENU LIST ---");

  if (menuItems.length === 0) {
    console.log("ℹ️ No menu items available.");
    return;
  }

  const formattedTable = menuItems.map((item) => ({
    ID: item.id,
    Name: item.name,
    Category: item.category,
    Price: `Rp ${item.price.toLocaleString("id-ID")}`,
    Stock: item.stock,
  }));

  console.table(formattedTable);

  const detailId = (
    await rl.question("Enter Menu ID to view details (or press Enter to return): ")
  )
    .trim()
    .toUpperCase();

  if (!detailId) {
    return;
  }

  const foundItem = menuItems.find((item) => item.id.toUpperCase() === detailId);
  if (!foundItem) {
    console.log(`❌ Error: Item with ID '${detailId}' not found.`);
    return;
  }

  console.log("\n--- MENU ITEM DETAILS ---");
  console.log(`ID       : ${foundItem.id}`);
  console.log(`Name     : ${foundItem.name}`);
  console.log(`Category : ${foundItem.category}`);
  console.log(`Price    : Rp ${foundItem.price.toLocaleString("id-ID")}`);
  console.log(`Stock    : ${foundItem.stock} unit(s)`);
}

// [UPDATE] Edit existing item by ID (shows old values, blank input skips field)
async function updateMenuItemById(): Promise<void> {
  console.log("\n--- UPDATE MENU ITEM ---");

  if (menuItems.length === 0) {
    console.log("ℹ️ No menu items available to update.");
    return;
  }

  const targetId = (await rl.question("Enter Menu ID to update: ")).trim().toUpperCase();
  const target = menuItems.find((item) => item.id.toUpperCase() === targetId);

  if (!target) {
    console.log(`❌ Error: Item with ID '${targetId}' not found.`);
    return;
  }

  console.log("ℹ️ Press Enter on any field to keep its current value.");

  const newNameInput = (await rl.question(`Enter new name (${target.name}): `)).trim();
  const updatedName = newNameInput !== "" ? newNameInput : target.name;

  const newCategoryInput = (
    await rl.question(`Enter new category [Food/Beverage/Snack] (${target.category}): `)
  ).trim();
  let updatedCategory: MenuCategory = target.category;
  if (newCategoryInput !== "") {
    if (!isValidCategory(newCategoryInput)) {
      console.log("❌ Error: Invalid category. Update aborted.");
      return;
    }
    updatedCategory = newCategoryInput;
  }

  const newPriceInput = (await rl.question(`Enter new price (${target.price}): `)).trim();
  let updatedPrice = target.price;
  if (newPriceInput !== "") {
    const parsedPrice = Number(newPriceInput);
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      console.log("❌ Error: Price must be a valid number greater than 0. Update aborted.");
      return;
    }
    updatedPrice = parsedPrice;
  }

  const newStockInput = (await rl.question(`Enter new stock (${target.stock}): `)).trim();
  let updatedStock = target.stock;
  if (newStockInput !== "") {
    const parsedStock = Number(newStockInput);
    if (
      Number.isNaN(parsedStock) ||
      !Number.isInteger(parsedStock) ||
      parsedStock < 0
    ) {
      console.log("❌ Error: Stock must be a non-negative whole number. Update aborted.");
      return;
    }
    updatedStock = parsedStock;
  }

  target.name = updatedName;
  target.category = updatedCategory;
  target.price = updatedPrice;
  target.stock = updatedStock;

  console.log(`✅ Success! Item '${target.id}' (${target.name}) has been updated.`);
}

// [DELETE] Remove item by ID using findIndex(), y/n confirmation, and splice()
async function deleteMenuItemById(): Promise<void> {
  console.log("\n--- DELETE MENU ITEM ---");

  if (menuItems.length === 0) {
    console.log("ℹ️ No menu items available to delete.");
    return;
  }

  const targetId = (await rl.question("Enter Menu ID to delete: ")).trim().toUpperCase();
  const index = menuItems.findIndex((item) => item.id.toUpperCase() === targetId);

  if (index === -1) {
    console.log(`❌ Error: Item with ID '${targetId}' not found.`);
    return;
  }

  const targetItem = menuItems[index];
  if (!targetItem) {
    return;
  }

  const confirm = (
    await rl.question(
      `Are you sure you want to delete '${targetItem.name}' (${targetItem.id})? (y/n): `
    )
  )
    .trim()
    .toLowerCase();

  if (confirm === "y" || confirm === "yes") {
    menuItems.splice(index, 1);
    console.log(`✅ Success! Item '${targetItem.name}' (${targetItem.id}) deleted.`);
  } else {
    console.log("ℹ️ Deletion cancelled.");
  }
}

// [SEARCH] Case-insensitive keyword search + optional category filter + result count
async function searchMenuItems(): Promise<void> {
  console.log("\n--- SEARCH MENU ITEMS ---");

  const keyword = (await rl.question("Enter item ID or name keyword: ")).trim();
  if (!keyword) {
    console.log("❌ Error: Search keyword cannot be empty.");
    return;
  }

  const categoryInput = (
    await rl.question(
      "Filter by category (Food / Beverage / Snack, or press Enter for all): "
    )
  ).trim();

  if (categoryInput !== "" && !isValidCategory(categoryInput)) {
    console.log("❌ Error: Invalid category filter. Use Food, Beverage, or Snack.");
    return;
  }

  const lowerKeyword = keyword.toLowerCase();
  const results = menuItems.filter((item) => {
    const matchesKeyword =
      item.id.toLowerCase().includes(lowerKeyword) ||
      item.name.toLowerCase().includes(lowerKeyword);
    const matchesCategory = categoryInput === "" || item.category === categoryInput;
    return matchesKeyword && matchesCategory;
  });

  if (results.length === 0) {
    console.log(`ℹ️ No menu items found matching '${keyword}'.`);
    return;
  }

  console.log(`\n✅ Found ${results.length} matching item(s):`);
  let totalFilteredStock = 0;

  // Standard 'for' loop with 3-level nested 'if' and compound assignment (+=)
  for (let i = 0; i < results.length; i++) {
    const current = results[i];
    if (current) {
      if (current.stock >= 0) {
        if (current.price > 0) {
          totalFilteredStock += current.stock;
        }
      }
    }
  }

  // 'for...of' loop to format display table
  const formattedResults: Array<{
    ID: string;
    Name: string;
    Category: MenuCategory;
    Price: string;
    Stock: number;
  }> = [];

  for (const item of results) {
    formattedResults.push({
      ID: item.id,
      Name: item.name,
      Category: item.category,
      Price: `Rp ${item.price.toLocaleString("id-ID")}`,
      Stock: item.stock,
    });
  }

  console.table(formattedResults);
  console.log(`📦 Total stock across matched item(s): ${totalFilteredStock} unit(s).`);
}

// [TRANSACTION] Process customer order, validate stock & payment, update stock, print receipt
async function processTransaction(): Promise<void> {
  console.log("\n--- CASHIER TRANSACTION ---");

  if (menuItems.length === 0) {
    console.log("ℹ️ No menu items available for transaction.");
    return;
  }

  console.table(
    menuItems.map((item) => ({
      ID: item.id,
      Name: item.name,
      Category: item.category,
      Price: `Rp ${item.price.toLocaleString("id-ID")}`,
      Stock: item.stock,
    }))
  );

  const cart: TransactionItem[] = [];
  let isOrdering = true;

  while (isOrdering) {
    const rawId = (
      await rl.question("\nEnter Menu ID to add (or 'done' to pay, 'cancel' to abort): ")
    )
      .trim()
      .toUpperCase();

    if (rawId === "CANCEL") {
      console.log("ℹ️ Transaction cancelled.");
      return;
    }

    if (rawId === "DONE") {
      isOrdering = false;
      break;
    }

    const selectedItem = menuItems.find((item) => item.id.toUpperCase() === rawId);
    if (!selectedItem) {
      console.log(`❌ Error: Menu ID '${rawId}' not found.`);
      continue;
    }

    const existingCartItem = cart.find((c) => c.id === selectedItem.id);
    const alreadyInCart = existingCartItem ? existingCartItem.qty : 0;
    const availableStock = selectedItem.stock - alreadyInCart;

    if (availableStock <= 0) {
      console.log(`❌ Error: '${selectedItem.name}' is out of stock.`);
      continue;
    }

    const qtyInput = (
      await rl.question(
        `Enter quantity for ${selectedItem.name} (Available: ${availableStock}): `
      )
    ).trim();
    const qty = Number(qtyInput);

    if (
      !qtyInput ||
      Number.isNaN(qty) ||
      !Number.isInteger(qty) ||
      qty <= 0 ||
      qty > availableStock
    ) {
      console.log(
        `❌ Error: Quantity must be a whole number between 1 and ${availableStock}.`
      );
      continue;
    }

    if (existingCartItem) {
      existingCartItem.qty += qty;
      existingCartItem.subtotal = existingCartItem.qty * existingCartItem.price;
    } else {
      cart.push({
        id: selectedItem.id,
        name: selectedItem.name,
        price: selectedItem.price,
        qty,
        subtotal: selectedItem.price * qty,
      });
    }

    console.log(`✅ Added ${qty}x ${selectedItem.name} to order.`);
  }

  if (cart.length === 0) {
    console.log("ℹ️ No items in order. Transaction cancelled.");
    return;
  }

  let totalBill = 0;
  for (const item of cart) {
    totalBill += item.subtotal;
  }

  console.log("\n--- ORDER SUMMARY ---");
  console.table(
    cart.map((item) => ({
      ID: item.id,
      Item: item.name,
      Price: `Rp ${item.price.toLocaleString("id-ID")}`,
      Qty: item.qty,
      Subtotal: `Rp ${item.subtotal.toLocaleString("id-ID")}`,
    }))
  );
  console.log(`Total Bill : Rp ${totalBill.toLocaleString("id-ID")}`);

  const payInput = (await rl.question("Enter payment amount (Rp): ")).trim();
  const payment = Number(payInput);

  if (!payInput || Number.isNaN(payment) || payment < totalBill) {
    console.log("❌ Error: Insufficient payment amount. Transaction cancelled.");
    return;
  }

  // Deduct stock from menuItems after successful payment
  for (const cartItem of cart) {
    const menuRecord = menuItems.find((m) => m.id === cartItem.id);
    if (menuRecord) {
      menuRecord.stock -= cartItem.qty;
    }
  }

  const change = payment - totalBill;

  console.log("\n========================================");
  console.log("          TRANSACTION RECEIPT           ");
  console.log("========================================");
  for (const item of cart) {
    console.log(
      `${item.name} (${item.qty}x @ Rp ${item.price.toLocaleString("id-ID")}) = Rp ${item.subtotal.toLocaleString("id-ID")}`
    );
  }
  console.log("----------------------------------------");
  console.log(`TOTAL   : Rp ${totalBill.toLocaleString("id-ID")}`);
  console.log(`CASH    : Rp ${payment.toLocaleString("id-ID")}`);
  console.log(`CHANGE  : Rp ${change.toLocaleString("id-ID")}`);
  console.log("========================================");
  console.log("✅ Transaction completed! Menu stock updated.");
}

// ==========================================
// 4. MAIN APPLICATION LOOP
// ==========================================
async function main(): Promise<void> {
  let isRunning = true;

  try {
    while (isRunning) {
      displayMainMenu();
      const choice = (await rl.question("Select an option (0-6): ")).trim();

      switch (choice) {
        case "1":
          await createMenuItem();
          break;
        case "2":
          await readAllMenuItems();
          break;
        case "3":
          await updateMenuItemById();
          break;
        case "4":
          await deleteMenuItemById();
          break;
        case "5":
          await searchMenuItems();
          break;
        case "6":
          await processTransaction();
          break;
        case "0":
          isRunning = false;
          console.log("\nThank you for using Canteen Cashier Console App. Goodbye!");
          break;
        default:
          console.log("❌ Invalid option. Please enter a number between 0 and 6.");
          break;
      }
    }
  } finally {
    rl.close();
  }
}

main();