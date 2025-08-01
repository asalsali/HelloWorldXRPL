const xrpl = require('xrpl');

const displayLastLedgerIndex = async () => {



    const client = new xrpl.Client("wss://xrplcluster.com");
    await client.connect();

    const ledgerInfo = await client.request({
        command: "ledger",
        ledger_index: "validated",
    });

    console.log(`Hello World from the XRP Ledger, the last index was: ${ledgerInfo.result.ledger.ledger_index}`);

    await client.disconnect();


};



displayLastLedgerIndex();
