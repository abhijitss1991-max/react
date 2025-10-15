/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Infinite Computer Solutions, September 2021
 * This class exposes  wrapper methods for web storage 
 */
/*
 * Wrapper around browser storage.
 * Currently it uses localStorage
 */
export default class Storage {
	
  // Update storage method here.
  static storage = localStorage;

  static setItem(key, value) {
    this.storage.setItem(key, value);
  }

  static getItem(key) {
    return this.storage.getItem(key);
  }

  static removeItem(key) {
    this.storage.removeItem(key);
  }

  static clear() {
    this.storage.clear();
  }
}
