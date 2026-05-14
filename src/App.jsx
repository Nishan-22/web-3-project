import { useState } from 'react'
import { Web3 } from 'web3';



const web3 = new Web3('https://eth-mainnet.g.alchemy.com/v2/ILBM3SSoBr3m5FvsUW8Fn');

const bloocknum = web3.eth.getBlockNumber().then(console.log);
console.log("block number:", bloocknum)
let getBalance = async () => {
  let balance = await web3.eth.getBalance("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")
  console.log("Your balance is ", balance)
}
getBalance();
const chainid = await web3.eth.getChainId();
console.log("chainid:", chainid);


const transfee = await web3.eth.getTransactionCount('0x37826D8B5F4B175517A0f42c886f8Fca38C55Fe7');
console.log("Transaction fee:", transfee);


const gprice = await web3.eth.getGasPrice();
console.log("gas price is :", gprice);



function App() {
  


  return (
    <p class="text-red-500 text-center">Nishan</p>
    
  )

}
export default App

