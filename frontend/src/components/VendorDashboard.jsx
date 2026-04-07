import React, { useState } from 'react';
import { Activity, Search, AlertTriangle, Pill, Save, Edit3, Droplet, MapPin, TrendingUp, Package, Plus, Trash2 } from 'lucide-react';

const initialInventory = [
  { id: 1, name: 'Amoxicillin 500mg', quantity: 120, expiryDate: '2026-10-15', cost: '$12.00' },
  { id: 2, name: 'Ibuprofen 400mg', quantity: 350, expiryDate: '2027-02-01', cost: '$8.50' },
  { id: 3, name: 'Paracetamol 500mg', quantity: 500, expiryDate: '2028-05-20', cost: '$5.00' },
  { id: 4, name: 'Saline Solution 1L', quantity: 80, expiryDate: '2025-11-30', cost: '$15.00' },
  { id: 5, name: 'Insulin Glargine', quantity: 45, expiryDate: '2026-08-10', cost: '$45.00' },
  { id: 6, name: 'Azithromycin 250mg', quantity: 200, expiryDate: '2027-07-11', cost: '$22.00' },
  { id: 7, name: 'Cetirizine 10mg', quantity: 400, expiryDate: '2026-12-05', cost: '$6.00' }
].sort((a, b) => a.name.localeCompare(b.name));

const VendorDashboard = ({ userName }) => {
  const [inventory, setInventory] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = () => {
    fetch('http://localhost:8080/api/inventory/vendor/1') // Mocking Vendor 1
      .then(res => res.json())
      .then(data => {
        // Map backend schema (id, itemName, quantity, expiry) to frontend fields
        const mapped = data.map(item => ({
          id: item.id,
          name: item.itemName,
          quantity: item.quantity,
          expiryDate: item.expiry,
          cost: '$0.00' // cost is not in current backend schema, keeping placeholder
        }));
        setInventory(mapped.sort((a, b) => a.name.localeCompare(b.name)));
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Inventory fetch failed:", err);
        setIsLoading(false);
      });
  };

  const filteredInventory = inventory.filter(item => 
    (item.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInputChange = (id, field, value) => {
    setInventory(inventory.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleSave = () => {
    setIsEditing(false);
    
    // For each item, sync with backend
    // Typically you'd do this in a single transaction or batch, but following simple CRUD for now
    inventory.forEach(item => {
      const payload = {
        vendor: { id: 1 },
        itemName: item.name,
        quantity: parseInt(item.quantity) || 0,
        expiry: item.expiryDate
      };

      const method = item.id > 2000000000000 ? 'POST' : 'PUT'; // Check if it's a new temp ID (Date.now())
      const url = method === 'PUT' ? `http://localhost:8080/api/inventory/${item.id}` : 'http://localhost:8080/api/inventory';

      fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      .then(() => fetchInventory()); // Refresh list to get real IDs
    });
  };

  const handleAddItem = () => {
    const newItem = {
      id: Date.now(), // Temporary ID until saved
      name: '',
      quantity: '',
      expiryDate: '',
      cost: '$0.00'
    };
    setInventory([newItem, ...inventory]);
    setIsEditing(true);
    setSearchQuery('');
  };

  const handleDeleteItem = (id) => {
    if (id > 2000000000000) {
      // Just local temp item
      setInventory(inventory.filter(item => item.id !== id));
      return;
    }

    fetch(`http://localhost:8080/api/inventory/${id}`, { method: 'DELETE' })
      .then(() => {
        setInventory(inventory.filter(item => item.id !== id));
      })
      .catch(err => console.error("Delete failed:", err));
  };

  return (
    <>
      {/* Welcome Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">
          Vendor Control Panel: <span className="text-bright-orange">{userName}</span>
        </h1>
        <p className="text-gray-500 font-medium">Manage your local inventory and respond to regional emergency alerts.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Emergency Feed */}
        <div className="xl:col-span-1 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="text-bright-orange" size={24} />
            <h2 className="text-xl font-bold text-slate-800">Emergency Queue</h2>
          </div>

          {/* Alert Cards */}
          <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-bright-orange opacity-10 rounded-bl-full"></div>
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-orange-100 text-bright-orange flex items-center justify-center shrink-0">
                <Droplet size={18} fill="currentColor" />
              </div>
              <div className="w-full">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-orange-900 leading-tight">O+ Blood Needed</p>
                  <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded animate-pulse">URGENT</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-orange-800/70 font-bold mb-3">
                  <MapPin size={12} /> City General Hospital (1.2km)
                </div>
                <button className="w-full bg-bright-orange hover:bg-orange-700 text-white text-sm font-bold py-2 rounded-lg transition-colors">
                  Respond & Fulfill
                </button>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-brand-blue opacity-10 rounded-bl-full"></div>
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-blue-100 text-brand-blue flex items-center justify-center shrink-0">
                <Pill size={18} fill="currentColor" />
              </div>
              <div className="w-full">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-blue-900 leading-tight">10x Insulin Vials</p>
                  <span className="text-blue-700 text-xs font-bold">5m ago</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-blue-800/70 font-bold mb-3">
                  <MapPin size={12} /> Pharmacy Row (3km)
                </div>
                <button className="w-full bg-white text-brand-blue border border-brand-blue hover:bg-brand-blue hover:text-white text-sm font-bold py-2 rounded-lg transition-colors">
                  Check Inventory
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 text-slate-800 mb-2">
              <TrendingUp size={20} className="text-green-500" />
              <h3 className="font-bold">Regional Demand Stats</h3>
            </div>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">Local pharmacies report a 15% spike in <span className="font-bold text-gray-700">Antibiotic</span> requests today. Ensure your inventory is adequately stocked.</p>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Inventory Database */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full min-h-[500px]">
            
            {/* Toolbar */}
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                  <Package size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Inventory Database</h2>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{inventory.length} Items Listed (A-Z)</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative w-full md:w-64">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={16} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search medicines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
                
                <button 
                  onClick={handleAddItem}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 w-10 h-10 rounded-xl shadow-sm transition-all flex items-center justify-center shrink-0"
                  title="Add New Medicine"
                >
                  <Plus size={20} strokeWidth={2.5} />
                </button>

                {isEditing ? (
                  <button 
                    onClick={handleSave}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-green-500/20 transition-all flex items-center gap-2 shrink-0"
                  >
                    <Save size={16} /> Save Changes
                  </button>
                ) : (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="bg-bright-orange hover:bg-orange-700 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-orange-500/20 transition-all flex items-center gap-2 shrink-0"
                  >
                    <Edit3 size={16} /> Update Data
                  </button>
                )}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white border-b border-gray-100 text-xs uppercase tracking-wider font-bold text-gray-400">
                    <th className="px-6 py-4">Medicine Name</th>
                    <th className="px-6 py-4 w-24">Quantity</th>
                    <th className="px-6 py-4 w-32">Expiry Date</th>
                    <th className="px-6 py-4 w-28">Cost / Unit</th>
                    <th className="px-6 py-4 w-20 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-sm">
                  {filteredInventory.length > 0 ? (
                    filteredInventory.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-700">
                          {isEditing ? (
                            <input 
                              type="text" 
                              value={item.name} 
                              onChange={(e) => handleInputChange(item.id, 'name', e.target.value)}
                              className="w-full p-1.5 border border-gray-200 rounded focus:ring-2 focus:ring-bright-orange outline-none bg-white" 
                            />
                          ) : (
                            <div className="flex items-center gap-3">
                              <Pill size={14} className="text-gray-400" /> {item.name}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-600 font-medium">
                          {isEditing ? (
                            <input 
                              type="number" 
                              value={item.quantity} 
                              onChange={(e) => handleInputChange(item.id, 'quantity', e.target.value)}
                              className="w-full p-1.5 border border-gray-200 rounded focus:ring-2 focus:ring-bright-orange outline-none bg-white" 
                            />
                          ) : (
                            <span className={item.quantity < 50 ? 'text-bright-orange font-bold flex items-center gap-1 pb-0.5' : ''}>
                              {item.quantity < 50 && <AlertTriangle size={12} />} {item.quantity}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                          {isEditing ? (
                            <input 
                              type="date" 
                              value={item.expiryDate} 
                              onChange={(e) => handleInputChange(item.id, 'expiryDate', e.target.value)}
                              className="w-full p-1 border border-gray-200 rounded focus:ring-2 focus:ring-bright-orange outline-none bg-white text-xs" 
                            />
                          ) : (
                            item.expiryDate
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-600 font-bold whitespace-nowrap">
                          {isEditing ? (
                            <input 
                              type="text" 
                              value={item.cost} 
                              onChange={(e) => handleInputChange(item.id, 'cost', e.target.value)}
                              className="w-full p-1.5 border border-gray-200 rounded focus:ring-2 focus:ring-bright-orange outline-none bg-white" 
                            />
                          ) : (
                            item.cost
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button 
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
                            title="Delete Item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-gray-400 font-medium">
                        No medicines found matching "{searchQuery}"
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>

      </div>
    </>
  );
};

export default VendorDashboard;
