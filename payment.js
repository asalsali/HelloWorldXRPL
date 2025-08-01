const xrpl = require("xrpl");

console.log("Payment script starting...");

const sendPayment = async (fromSeed, toAddress, amountXRP) => {
    let client;
    
    try {
        console.log("Creating wallet from seed...");
        // Create wallet from seed
        const wallet = xrpl.Wallet.fromSeed(fromSeed);
        console.log('Source wallet address:', wallet.address);
        
        console.log("Creating client and connecting...");
        // Create client and connect
        client = new xrpl.Client("wss://s.altnet.rippletest.net:51233");
        await client.connect();
        console.log('Connected to XRPL testnet');
        
        console.log("Checking wallet balance...");
        // Check source wallet balance
        const accountInfo = await client.request({
            command: "account_info",
            account: wallet.address,
            ledger_index: "validated"
        });
        
        const balance = accountInfo.result.account_data.Balance;
        console.log('Source wallet balance:', xrpl.dropsToXrp(balance), 'XRP');
        
        console.log("Validating destination address...");
        // Validate destination address
        if (!xrpl.isValidAddress(toAddress)) {
            throw new Error('Invalid destination address');
        }
        
        console.log("Creating payment object...");
        // Create payment object
        const payment = {
            "TransactionType": "Payment",
            "Account": wallet.address,
            "Amount": xrpl.xrpToDrops(amountXRP),
            "Destination": toAddress
        };
        
        console.log(`Preparing payment of ${amountXRP} XRP to ${toAddress}`);
        
        // Prepare transaction
        const prepared = await client.autofill(payment);
        
        // Sign the transaction
        const signed = wallet.sign(prepared);
        
        console.log("Submitting transaction...");
        // Submit the transaction and wait for the result
        const result = await client.submitAndWait(signed.tx_blob);
        
        console.log('Payment successful!');
        console.log('Transaction hash:', result.result.hash);
        console.log('Transaction status:', result.result.meta.TransactionResult);
        
        return result;
        
    } catch (error) {
        console.error('Payment failed:', error.message);
        if (error.data) {
            console.error('Error details:', error.data);
        }
        throw error;
    } finally {
        // Disconnect from the client
        if (client) {
            await client.disconnect();
            console.log('Disconnected from XRPL');
        }
    }
};

// Test the payment function
const testPayment = async () => {
    try {
        console.log('=== Testing XRP Payment ===');
        
        // Test parameters (replace with your own)
        const sourceSeed = "sEdTjuDGiKs5QSMx4wZcvKC5YiqFWBm";
        const destinationAddress = "rUEqkiEztTuZb3q2nczWdZPeb52SYqeBqc";
        const amountXRP = 1;
        
        const result = await sendPayment(sourceSeed, destinationAddress, amountXRP);
        
        console.log('=== Payment Test Complete ===');
        return result;
        
    } catch (error) {
        console.error('Payment test failed:', error.message);
    }
};

console.log("About to run testPayment...");
// Run the test
testPayment().then(() => {
    console.log("Test completed successfully");
}).catch(error => {
    console.error("Test failed with error:", error);
});