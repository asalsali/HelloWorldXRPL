const xrpl = require("xrpl");

const generateWallet = async () => {
    try {
        const newWallet = xrpl.Wallet.generate();
        console.log('Generated wallet successfully:');
        console.log('Address:', newWallet.address);
        console.log('Seed:', newWallet.seed);
        console.log('Public Key:', newWallet.publicKey);
        console.log('Private Key:', newWallet.privateKey);
        return newWallet;
    } catch (error) {
        console.error('Error generating wallet:', error);
        throw error;
    }
};

// Derive address from seed
const deriveAddressFromSeed = async (seed) => {
    try {
        const wallet = xrpl.Wallet.fromSeed(seed);
        console.log('Derived wallet from seed:');
        console.log('Seed:', seed);
        console.log('Address:', wallet.address);
        console.log('Public Key:', wallet.publicKey);
        console.log('Private Key:', wallet.privateKey);
        return wallet;
    } catch (error) {
        console.error('Error deriving address from seed:', error);
        throw error;
    }
};

// Validate seed format
const validateSeed = (seed) => {
    try {
        xrpl.Wallet.fromSeed(seed);
        return true;
    } catch (error) {
        return false;
    }
};

const fundWallet = async (wallet) => {
    try {
        const client = new xrpl.Client("wss://s.altnet.rippletest.net:51233");
        await client.connect();
        
        const fundResponse = await client.fundWallet();
        console.log('Funded wallet with testnet XRP');
        console.log('Funded wallet address:', fundResponse.wallet.address);
        console.log('Balance:', fundResponse.balance);
        
        await client.disconnect();
        return fundResponse.wallet;
    } catch (error) {
        console.error('Error funding wallet:', error);
        throw error;
    }
};

const testWalletGeneration = async () => {
    try {
        console.log('=== Testing Wallet Generation ===');
        
        // Generate a new wallet
        const wallet = await generateWallet();
        
        // Test deriving address from the generated seed
        console.log('\n=== Testing Address Derivation ===');
        const derivedWallet = await deriveAddressFromSeed(wallet.seed);
        
        // Verify the addresses match
        if (wallet.address === derivedWallet.address) {
            console.log('✅ Address derivation successful - addresses match!');
        } else {
            console.log('❌ Address derivation failed - addresses do not match!');
        }
        
        // Fund the wallet (testnet only)
        const fundedWallet = await fundWallet(wallet);
        
        console.log('\n=== Wallet Generation Test Complete ===');
        return fundedWallet;
    } catch (error) {
        console.error('Test failed:', error);
    }
};

// Test with a specific seed (optional)
const testWithSpecificSeed = async () => {
    try {
        console.log('\n=== Testing with Specific Seed ===');
        
        // Example seed (replace with your own)
        const testSeed = "sEdT1nscVrK1WvcEWDKeZG5CoSWdsvF";
        
        if (validateSeed(testSeed)) {
            const wallet = await deriveAddressFromSeed(testSeed);
            console.log('✅ Seed is valid and wallet derived successfully');
        } else {
            console.log('❌ Invalid seed format');
        }
    } catch (error) {
        console.error('Test with specific seed failed:', error);
    }
};

// Run the tests
testWalletGeneration();
// Uncomment the line below to test with a specific seed
 testWithSpecificSeed();

