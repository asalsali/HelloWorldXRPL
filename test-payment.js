const xrpl = require("xrpl");

console.log("Script starting...");

const testSimpleConnection = async () => {
    try {
        console.log("Testing XRPL connection...");
        
        const client = new xrpl.Client("wss://s.altnet.rippletest.net:51233");
        console.log("Client created, attempting to connect...");
        
        await client.connect();
        console.log("✅ Connected to XRPL testnet successfully!");
        
        // Test a simple request
        const ledgerInfo = await client.request({
            command: "ledger",
            ledger_index: "validated",
        });
        
        console.log("✅ Ledger info retrieved:", ledgerInfo.result.ledger.ledger_index);
        
        await client.disconnect();
        console.log("✅ Disconnected from XRPL");
        
    } catch (error) {
        console.error("❌ Connection test failed:", error.message);
        console.error("Full error:", error);
    }
};

const testWalletCreation = async () => {
    try {
        console.log("\nTesting wallet creation...");
        
        const wallet = xrpl.Wallet.fromSeed("sEdTjuDGiKs5QSMx4wZcvKC5YiqFWBm");
        console.log("✅ Wallet created successfully!");
        console.log("Address:", wallet.address);
        
    } catch (error) {
        console.error("❌ Wallet creation failed:", error.message);
        console.error("Full error:", error);
    }
};

const runTests = async () => {
    console.log("=== Starting Tests ===");
    
    await testSimpleConnection();
    await testWalletCreation();
    
    console.log("=== Tests Complete ===");
};

// Run the tests
runTests().catch(error => {
    console.error("❌ Test runner failed:", error);
}); 