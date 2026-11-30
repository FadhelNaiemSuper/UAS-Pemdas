import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// ==========================================
// 1. DATA TYPES & IN-MEMORY STORAGE
// ==========================================
type MenuCategory = "Food" | "Beverage" | "Snack";

interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  stock: number;
}

// Initial seed data (In-Memory Array of Objects)
const menuItems: MenuItem[] = [
  { id: "M001", name: "Nasi Goreng", category: "Food", price: 15000, stock: 20 },
  { id: "M002", name: "Es Teh Manis", category: "Beverage", price: 5000, stock: 35 },
  { id: "M003", name: "Pisang Goreng", category: "Snack", price: 8000, stock: 15 },
];

const rl = readline.createInterface({ input, output });

// ==========================================
// 2. HELPER FUNCTIONS (VALIDATION)
// ==========================================
function isValidCategory(value: string): value is MenuCategory {
  return value === "Food" || value === "Beverage" || value === "Snack";
}

function generateNextId(): string {
  if (menuItems.length === 0) return "M001";
  const lastIdNum = Math.max(
    ...menuItems.map((item) => parseInt(item.id.replace("M", ""), 10) || 0)
  );
  return `M${String(lastIdNum + 1).padStart(3, "0")}`;
}

// ==========================================
// 3. CRUD FUNCTIONS
// ==========================================

// [CREATE] Add new menu item with basic input validation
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
    console.log("❌ Error: Invalid category. Must be 'Food', 'Beverage', or 'Snack'.");
    return;
  }

  const priceInput = await rl.question("Enter price (Rp): ");
  const price = Number(priceInput);
  if (isNaN(price) || price <= 0) {
    console.log("❌ Error: Price must be a positive number.");
    return;
  }

  const stockInput = await rl.question("Enter initial stock: ");
  const stock = Number(stockInput);
  if (!Number.isInteger(stock) || stock < 0) {
    console.log("❌ Error: Stock must be a non-negative integer.");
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

// [READ] Display all menu items in a clean table format
function readAllMenuItems(): void {
  console.log("\n--- CANTEEN MENU LIST ---");
  if (menuItems.length === 0) {
    console.log("ℹ️  Menu is currently empty.");
    return;
  }

  console.table(
    menuItems.map((item) => ({
      ID: item.id,
      Name: item.name,
      Category: item.category,
      "Price (Rp)": item.price.toLocaleString("id-ID"),
      Stock: item.stock,
    }))
  );
}

// [UPDATE] Edit existing menu item by ID
async function updateMenuItemById(): Promise<void> {
  console.log("\n--- UPDATE MENU ITEM ---");
  readAllMenuItems();

  const id = (await rl.question("Enter Item ID to update (e.g., M001): "))
    .trim()
    .toUpperCase();
  const item = menuItems.find((m) => m.id === id);

  if (!item) {
    console.log(`❌ Error: Item with ID '${id}' not found.`);
    return;
  }

  console.log(`Editing: ${item.name} (Leave blank to keep current value)`);

  const newName = (await rl.question(`New name [${item.name}]: `)).trim();
  if (newName) item.name = newName;

  const newCategory = (
    await rl.question(`New category (Food/Beverage/Snack) [${item.category}]: `)
  ).trim();
  if (newCategory) {
    if (isValidCategory(newCategory)) {
      item.category = newCategory;
    } else {
      console.log("⚠️  Invalid category input. Keeping previous category.");
    }
  }

  const newPriceStr = (await rl.question(`New price [${item.price}]: `)).trim();
  if (newPriceStr) {
    const newPrice = Number(newPriceStr);
    if (!isNaN(newPrice) && newPrice > 0) {
      item.price = newPrice;
    } else {
      console.log("⚠️  Invalid price input. Keeping previous price.");
    }
  }

  const newStockStr = (await rl.question(`New stock [${item.stock}]: `)).trim();
  if (newStockStr) {
    const newStock = Number(newStockStr);
    if (Number.isInteger(newStock) && newStock >= 0) {
      item.stock = newStock;
    } else {
      console.log("⚠️  Invalid stock input. Keeping previous stock.");
    }
  }

  console.log(`✅ Success! Item '${item.id}' has been updated.`);
}

// [DELETE] Remove menu item by ID with confirmation
async function deleteMenuItemById(): Promise<void> {
  console.log("\n--- DELETE MENU ITEM ---");
  readAllMenuItems();

  const id = (await rl.question("Enter Item ID to delete (e.g., M001): "))
    .trim()
    .toUpperCase();
  const index = menuItems.findIndex((m) => m.id === id);

  if (index === -1) {
    console.log(`❌ Error: Item with ID '${id}' not found.`);
    return;
  }

  const target = menuItems[index];
  if (!target) return;
  const confirm = (
    await rl.question(
      `Are you sure you want to delete '${target.name}' (${target.id})? (y/n): `
    )
  )
    .trim()
    .toLowerCase();

  if (confirm === "y" || confirm === "yes") {
    menuItems.splice(index, 1);
    console.log(`✅ Success! Item '${target.name}' (${target.id}) deleted.`);
  } else {
    console.log("ℹ️  Deletion cancelled.");
  }
}

// [SEARCH] Stub for Progress 4
function searchMenuItems(): void {
  console.log("\nℹ️  Search feature will be implemented in Progress 4.");
}

// ==========================================
// 4. MAIN MENU LOOP
// ==========================================
async function main(): Promise<void> {
  let isRunning = true;

  while (isRunning) {
    console.log("\n========================================");
    console.log("   CANTEEN CASHIER CONSOLE APP (v0.3)   ");
    console.log("========================================");
    console.log("1. Add New Menu Item (Create)");
    console.log("2. View All Menu Items (Read)");
    console.log("3. Update Menu Item (Update)");
    console.log("4. Delete Menu Item (Delete)");
    console.log("5. Search Menu Items (Coming Soon)");
    console.log("0. Exit");
    console.log("========================================");

    const choice = (await rl.question("Select an option (0-5): ")).trim();

    switch (choice) {
      case "1":
        await createMenuItem();
        break;
      case "2":
        readAllMenuItems();
        break;
      case "3":
        await updateMenuItemById();
        break;
      case "4":
        await deleteMenuItemById();
        break;
      case "5":
        searchMenuItems();
        break;
      case "0":
        console.log("👋 Thank you for using Canteen Cashier Console App!");
        isRunning = false;
        break;
      default:
        console.log("❌ Invalid option. Please enter a number between 0 and 5.");
    }
  }

  rl.close();
}

main();