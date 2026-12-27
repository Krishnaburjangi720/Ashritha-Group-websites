import groupJson from './group.json';
import supermarketJson from './supermarket.json';
import chitFundsJson from './chitFunds.json';
import type { ChitFundsData, GroupConfig, SupermarketData } from '../types/showcase';

export const groupData = groupJson as GroupConfig;
export const supermarketData = supermarketJson as SupermarketData;
export const chitFundsData = chitFundsJson as ChitFundsData;
