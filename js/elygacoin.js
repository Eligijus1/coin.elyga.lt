/* eLyga coin branduolys naršyklei.
   Tie patys principai kaip PHP pavyzdžiuose (github.com/Eligijus1/Blockchain_in_PHP):
   Pow.php, Block.php, Blockchain.php. Čia tik perrašyta į JavaScript, kad veiktų be serverio. */
(function (root) {
  'use strict';

  var K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);
  var W = new Int32Array(64);
  var encoder = new TextEncoder();

  /* SHA-256 iš baitų masyvo. Grąžina 8 žodžius (Int32Array). */
  function sha256Words(bytes, length) {
    var l = length === undefined ? bytes.length : length;
    var total = ((l + 72) >> 6) << 6;
    var m = new Uint8Array(total);
    m.set(l === bytes.length ? bytes : bytes.subarray(0, l));
    m[l] = 0x80;
    var dv = new DataView(m.buffer);
    dv.setUint32(total - 8, Math.floor((l * 8) / 4294967296));
    dv.setUint32(total - 4, (l * 8) >>> 0);

    var h0 = 0x6a09e667 | 0, h1 = 0xbb67ae85 | 0, h2 = 0x3c6ef372 | 0, h3 = 0xa54ff53a | 0;
    var h4 = 0x510e527f | 0, h5 = 0x9b05688c | 0, h6 = 0x1f83d9ab | 0, h7 = 0x5be0cd19 | 0;
    var i, a, b, c, d, e, f, g, h, x, y, t1, t2;

    for (var o = 0; o < total; o += 64) {
      for (i = 0; i < 16; i++) W[i] = dv.getInt32(o + i * 4);
      for (i = 16; i < 64; i++) {
        x = W[i - 15]; y = W[i - 2];
        W[i] = (W[i - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ (x >>> 3)) +
                W[i - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ (y >>> 10))) | 0;
      }
      a = h0; b = h1; c = h2; d = h3; e = h4; f = h5; g = h6; h = h7;
      for (i = 0; i < 64; i++) {
        t1 = (h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) +
              ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0;
        t2 = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) +
              ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7];
  }

  function toHex(words) {
    var s = '';
    for (var i = 0; i < words.length; i++) s += ('0000000' + (words[i] >>> 0).toString(16)).slice(-8);
    return s;
  }

  /* Pow::hash($message) */
  function hash(message) {
    return toHex(sha256Words(encoder.encode(String(message))));
  }

  /* Ar maiša prasideda bent `zeros` šešioliktainių nulių (iki 8). */
  function leadingZeros(firstWord, zeros) {
    return zeros <= 0 ? true : (firstWord >>> (32 - 4 * zeros)) === 0;
  }

  /* Pow::isValidNonce($message, $nonce, $frontString) */
  function isValidNonce(message, nonce, zeros) {
    return leadingZeros(sha256Words(encoder.encode(String(message) + nonce))[0], zeros);
  }

  /* Paruošia kasimą: grąžina funkciją, kuri patikrina `count` kandidatų ir pasako, ar rado.
     Padalinta į dalis, kad naršyklė nesustingtų. */
  function miner(message, zeros) {
    var prefix = encoder.encode(String(message));
    var buf = new Uint8Array(prefix.length + 20);
    buf.set(prefix);
    var nonce = 0;
    return {
      get tried() { return nonce; },
      step: function (count) {
        var end = nonce + count;
        for (; nonce < end; nonce++) {
          var s = String(nonce), p = prefix.length;
          for (var i = 0; i < s.length; i++) buf[p + i] = s.charCodeAt(i);
          var words = sha256Words(buf, p + s.length);
          if (leadingZeros(words[0], zeros)) {
            return { nonce: nonce, hash: toHex(words) };
          }
        }
        return null;
      }
    };
  }

  /* Pow::findNonce: sinchroninis, skirtas trumpiems kasimams ir testams. */
  function findNonce(message, zeros) {
    var m = miner(message, zeros), r;
    while (!(r = m.step(100000))) { /* ieškome toliau */ }
    return r.nonce;
  }

  /* Block.php: blokas su žinute. previousHash pirmam (genesis) blokui tuščias. */
  function Block(message, previousHash, nonce, blockHash) {
    this.message = message;
    this.previousHash = previousHash || '';
    this.nonce = nonce;
    this.hash = blockHash;
  }
  Block.prototype.data = function () { return this.message + this.previousHash; };
  Block.prototype.isValid = function (zeros) {
    return this.nonce !== null && this.nonce !== undefined && isValidNonce(this.data(), this.nonce, zeros);
  };

  /* Blockchain::isValid: kiekvieno bloko nonce teisingas ir kiekvienas rodo į prieš jį esančio maišą.
     Grąžina kiekvieno bloko būklę, kad ją būtų galima parodyti. */
  function checkChain(blocks, zeros) {
    var result = { valid: true, blocks: [] };
    for (var i = 0; i < blocks.length; i++) {
      var pow = blocks[i].isValid(zeros);
      var link = i === 0 ? true : blocks[i - 1].hash === blocks[i].previousHash;
      result.blocks.push({ pow: pow, link: link });
      if (!pow || !link) result.valid = false;
    }
    return result;
  }

  root.ElygaCoin = {
    hash: hash,
    isValidNonce: isValidNonce,
    findNonce: findNonce,
    miner: miner,
    Block: Block,
    checkChain: checkChain
  };
})(typeof window !== 'undefined' ? window : globalThis);
