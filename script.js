const categories = [
    {
        name: 'Sorting & Searching',
        color: 'bg-yellow-100 text-yellow-800',
        algorithms: [
            { name: 'QuickSort', desc: 'Divide-and-conquer sorting with average-case O(n log n) performance' },
            { name: 'MergeSort', desc: 'Stable O(n log n) sorting using divide-and-conquer approach' },
            { name: 'Binary Search', desc: 'Efficient O(log n) search in sorted arrays' }
        ]
    },
    {
        name: 'Graph Algorithms',
        color: 'bg-green-100 text-green-800',
        algorithms: [
            { name: "Dijkstra's Algorithm", desc: 'Finds shortest paths in graphs with non-negative weights' },
            { name: 'A* Search', desc: 'Optimal pathfinding combining Dijkstra and greedy best-first' },
            { name: 'Kruskal\'s/Prim\'s', desc: 'Greedy methods for minimum spanning trees' }
        ]
    },
    {
        name: 'Cryptography & Security',
        color: 'bg-gray-100 text-gray-800',
        algorithms: [
            { name: 'RSA Algorithm', desc: 'Public-key cryptography using prime factorization' },
            { name: 'Diffie-Hellman', desc: 'Secure key exchange over insecure channels' },
            { name: 'SHA-256', desc: 'Cryptographic hash function used in Bitcoin' },
            { name: 'AES', desc: 'Symmetric-key encryption standard' }
        ]
    },
    {
        name: 'Machine Learning & AI',
        color: 'bg-teal-100 text-teal-800',
        algorithms: [
            { name: 'Backpropagation', desc: 'Neural network training via gradient calculation' },
            { name: 'k-means Clustering', desc: 'Unsupervised learning for data partitioning' },
            { name: 'SVM', desc: 'Classification using optimal hyperplanes' },
            { name: 'Gradient Descent', desc: 'Optimization for minimizing loss functions' },
            { name: 'Genetic Algorithms', desc: 'Evolutionary optimization inspired by natural selection' }
        ]
    },
    {
        name: 'Compression',
        color: 'bg-orange-100 text-orange-800',
        algorithms: [
            { name: 'Huffman Coding', desc: 'Lossless compression using frequency-based codes' },
            { name: 'LZ77/LZ78', desc: 'Dictionary-based compression algorithms' }
        ]
    },
    {
        name: 'Numerical & Mathematical',
        color: 'bg-stone-100 text-stone-800',
        algorithms: [
            { name: 'FFT', desc: 'Efficient Fourier transform computation' },
            { name: 'Euclidean Algorithm', desc: 'GCD calculation in O(log n) time' },
            { name: 'Sieve of Eratosthenes', desc: 'Ancient prime number sieve' },
            { name: 'Newton-Raphson', desc: 'Iterative root-finding method' },
            { name: 'Miller-Rabin', desc: 'Probabilistic primality test' }
        ]
    },
    {
        name: 'String Processing',
        color: 'bg-rose-100 text-rose-800',
        algorithms: [
            { name: 'KMP Algorithm', desc: 'Efficient string matching with prefix function' },
            { name: 'Boyer-Moore', desc: 'Fast string search with skip heuristic' }
        ]
    },
    {
        name: 'Optimization',
        color: 'bg-yellow-100 text-yellow-800',
        algorithms: [
            { name: 'Simplex Algorithm', desc: 'Linear programming optimization' }
        ]
    },
    {
        name: 'Quantum Computing',
        color: 'bg-green-100 text-green-800',
        algorithms: [
            { name: 'Shor\'s Algorithm', desc: 'Quantum integer factorization' },
            { name: 'Grover\'s Algorithm', desc: 'Quantum database search O(√n)' }
        ]
    },
    {
        name: 'Distributed Systems',
        color: 'bg-teal-100 text-teal-800',
        algorithms: [
            { name: 'Paxos Algorithm', desc: 'Consensus protocol for distributed systems' }
        ]
    },
    {
        name: 'Computer Vision',
        color: 'bg-orange-100 text-orange-800',
        algorithms: [
            { name: 'Canny Edge Detector', desc: 'Multi-stage edge detection algorithm' }
        ]
    },
    {
        name: 'Miscellaneous',
        color: 'bg-gray-100 text-gray-800',
        algorithms: [
            { name: 'PageRank', desc: 'Web page ranking algorithm' },
            { name: 'Bloom Filter', desc: 'Probabilistic set membership tester' },
            { name: 'TCP Congestion Control', desc: 'Network traffic management' }
        ]
    }
];



// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderAlgorithms(getAllAlgorithms());
});

function getAllAlgorithms() {
    return categories.flatMap(c => 
        c.algorithms.map(a => ({ 
            ...a, 
            category: { name: c.name, color: c.color } 
        }))
    );
}

function renderFilters() {
    const filterContainer = document.querySelector('.flex.gap-2');
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = `filter-btn px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 transition-colors font-medium shadow-sm ${category.color.replace('bg', 'hover:bg').replace('text', 'hover:text')} inline-flex items-center h-[42px] whitespace-nowrap`;
        btn.textContent = category.name;
        btn.dataset.category = category.name;
        filterContainer.appendChild(btn);
    });

    // Filter event listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('bg-orange-600', 'text-white', 'border-orange-600');
                b.classList.add('bg-orange-100', 'border-orange-300', 'text-orange-800');
            });
            this.classList.add('bg-orange-600', 'text-white', 'border-orange-600');
            this.classList.remove('bg-orange-100', 'border-orange-300', 'text-orange-800');
                
            const category = this.dataset.category;
            let filteredAlgorithms = category === 'all' 
                ? getAllAlgorithms() 
                : categories.find(c => c.name === category).algorithms.map(a => ({
                    ...a,
                    category: { name: category, color: categories.find(c => c.name === category).color }
                }));
            renderAlgorithms(filteredAlgorithms);
        });
    });
}

function renderAlgorithms(algorithms) {
    const grid = document.getElementById('algorithmGrid');
    grid.innerHTML = algorithms.map(algorithm => `
        <div class="group bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-indigo-100 cursor-pointer">
            <span class="inline-block text-xs font-medium ${algorithm.category.color} px-3 py-1.5 rounded-lg mb-4">
                ${algorithm.category.name}
            </span>
            <h3 class="text-xl font-semibold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">${algorithm.name}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">${algorithm.desc}</p>
        </div>
    `).join('');
}

// Search functionality
document.getElementById('search').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = getAllAlgorithms().filter(a => 
        a.name.toLowerCase().includes(searchTerm) || 
        a.desc.toLowerCase().includes(searchTerm)
    );
    renderAlgorithms(filtered);
});