// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

import {Script} from "../lib/forge-std/src/Script.sol";
import {Greeter} from "../src/Greeter.sol";

contract GreeterScript is Script {
    Greeter public greeterInstance;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        greeterInstance = new Greeter();

        vm.stopBroadcast();
    }
}