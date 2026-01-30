function hash(key, capacity) {
  let hashCode = 0;

  const primeNumber = 31;
  for (let i = 0; i < key.length; i++) {
    hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
  }

  return hashCode;
} 

function create(capacity) {
    let map = [];
    for (let i = 0; i < capacity; i++) {
        map.push([]);
    };
    return map;
};

function hashMap(loadFactor = 0.75, capacity = 16) {
    return {
        map: create(capacity),
        capacity,
        loadFactor,
        set(key, value) {
            if (this.length() / this.capacity >= this.loadFactor) {
                this.capacity *= 2;
                let newMap = create(this.capacity);
                for (let i = 0; i < this.map.length; ++i) {
                    for (let j = 0; j < this.map[i].length; ++j) {
                        let newKey = hash(this.map[i][j][0], this.capacity);
                        newMap[newKey].push([this.map[i][j][0], this.map[i][j][1]]);
                    };
                };
                this.map = newMap;
            };
            let newKey = hash(key, this.capacity);
            for (let i = 0; i < this.map[newKey].length; i++) {
                if (this.map[newKey][i][0] == key) return this.map[newKey][i] = [key, value];
            };
            return this.map[newKey].push([key, value]);
        },
        get(key) {
            let newKey = hash(key, this.capacity);
            for (let i = 0; i < this.map[newKey].length; i++) {
                if (this.map[newKey][i][0] == key) return this.map[newKey][i][1];
            };
            return null;
        },
        has(key) {
            let newKey = hash(key, this.capacity);
            for (let i = 0; i < this.map[newKey].length; i++) {
                if (this.map[newKey][i][0] == key) return true;
            };
            return false;
        },
        remove(key) {
            let newKey = hash(key, this.capacity);
            for (let i = 0; i < this.map[newKey].length; i++) {
                if (this.map[newKey][i][0] == key) {
                    this.map[newKey].splice(i, 1);
                    return true;
                };
            };
            return false;
        },
        length() {
            let n = 0;
            for (let i = 0; i < this.map.length; i++) {
                for (let j = 0; j < this.map[i].length; j++) {
                    ++n;
                };
            };
            return n;
        },
        clear() {
            for (let i = 0; i < this.map.length; i++) {
                this.map[i] = [];
            };
        },
        keys() {
            let arr = [];
            for (let i = 0; i < this.map.length; i++) {
                for (let j = 0; j < this.map[i].length; j++) {
                    arr.push(this.map[i][j][0]);
                };
            };
            return arr;
        },
        values() {
            let arr = [];
            for (let i = 0; i < this.map.length; i++) {
                for (let j = 0; j < this.map[i].length; j++) {
                    arr.push(this.map[i][j][1]);
                };
            };
            return arr;
        },
        entries() {
            let arr = [];
            for (let i = 0; i < this.map.length; i++) {
                for (let j = 0; j < this.map[i].length; j++) {
                    arr.push([this.map[i][j][0], this.map[i][j][1]]);
                };
            };
            return arr;
        },
    };
};

const test = hashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

console.log(test.entries());
console.log(test.length());
console.log(test.capacity);

test.set('moon', 'silver')

console.log(test.entries());
console.log(test.length());
console.log(test.capacity);