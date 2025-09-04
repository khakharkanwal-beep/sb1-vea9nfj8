import React, { useState } from 'react';
import { usePricing } from '../../context/PricingContext';
import { CreditCard, Plus, Edit, Trash2, Save, Copy, Eye, DollarSign, Users, Crown, Gift, Zap, Star, Target, ArrowUp, ArrowDown, Settings, CheckCircle, X, Play, Pause } from 'lucide-react';

const AdminPricing = () => {
  const { plans, updatePlan, addPlan, deletePlan, reorderPlans } = usePricing();
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPlan, setNewPlan] = useState({
    id: '',
    name: '',
    price: { monthly: 0, yearly: 0 },
    description: '',
    icon: 'Zap',
    color: 'blue',
    features: [''],
    limitations: [''],
    cta: 'Get Started',
    popular: false,
    enabled: true
  });

  const iconOptions = [
    { name: 'Gift', icon: Gift },
    { name: 'Zap', icon: Zap },
    { name: 'Users', icon: Users },
    { name: 'Crown', icon: Crown },
    { name: 'CreditCard', icon: CreditCard },
    { name: 'Star', icon: Star },
    { name: 'Target', icon: Target }
  ];

  const colorOptions = [
    'blue', 'green', 'purple', 'orange', 'red', 'indigo', 'pink', 'yellow'
  ];

  const handleCreatePlan = () => {
    if (!newPlan.name || !newPlan.description) {
      alert('Please fill in all required fields (name and description).');
      return;
    }
    
    const planToCreate = {
      ...newPlan,
      id: newPlan.name.toLowerCase().replace(/\s+/g, '-'),
      features: newPlan.features.filter(f => f.trim()),
      limitations: newPlan.limitations.filter(l => l.trim())
    };
    
    addPlan(planToCreate);
    alert(`✅ Plan "${planToCreate.name}" created successfully!`);
    setShowCreateModal(false);
    setNewPlan({
      id: '',
      name: '',
      price: { monthly: 0, yearly: 0 },
      description: '',
      icon: 'Zap',
      color: 'blue',
      features: [''],
      limitations: [''],
      cta: 'Get Started',
      popular: false,
      enabled: true
    });
  };

  const handleUpdatePlan = (planId: string, updates: any) => {
    updatePlan(planId, updates);
    alert(`✅ Plan updated successfully!`);
    setEditingPlan(null);
  };

  const handleDeletePlan = (planId: string) => {
    if (window.confirm(`Are you sure you want to delete the "${plans.find(p => p.id === planId)?.name}" plan? This action cannot be undone.`)) {
      deletePlan(planId);
      alert(`✅ Plan deleted successfully!`);
    }
  };

  const handleTogglePlan = (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (plan) {
      const newStatus = !plan.enabled;
      updatePlan(planId, { enabled: newStatus });
      alert(`✅ Plan "${plan.name}" ${newStatus ? 'enabled' : 'disabled'} successfully!`);
    }
  };

  const addFeature = (features: string[], setFeatures: (features: string[]) => void) => {
    setFeatures([...features, '']);
  };

  const updateFeature = (features: string[], index: number, value: string, setFeatures: (features: string[]) => void) => {
    const updated = [...features];
    updated[index] = value;
    setFeatures(updated);
  };

  const removeFeature = (features: string[], index: number, setFeatures: (features: string[]) => void) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const movePlan = (planId: string, direction: 'up' | 'down') => {
    const currentIndex = plans.findIndex(p => p.id === planId);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= plans.length) return;

    const newOrder = [...plans];
    [newOrder[currentIndex], newOrder[newIndex]] = [newOrder[newIndex], newOrder[currentIndex]];
    
    reorderPlans(newOrder.map(p => p.id));
  };

  const renderPlanEditor = (plan: any, isNew: boolean = false) => {
    const [editedPlan, setEditedPlan] = useState(plan);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              {isNew ? 'Create New Plan' : `Edit ${plan.name} Plan`}
            </h2>
            <button
              onClick={() => {
                setEditingPlan(null);
                setShowCreateModal(false);
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Plan Name</label>
                <input
                  type="text"
                  value={editedPlan.name}
                  onChange={(e) => setEditedPlan({ ...editedPlan, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Plan name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={editedPlan.description}
                  onChange={(e) => setEditedPlan({ ...editedPlan, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Plan description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Price ($)</label>
                <input
                  type="number"
                  value={editedPlan.price.monthly}
                  onChange={(e) => setEditedPlan({ 
                    ...editedPlan, 
                    price: { ...editedPlan.price, monthly: parseFloat(e.target.value) || 0 }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Yearly Price ($)</label>
                <input
                  type="number"
                  value={editedPlan.price.yearly}
                  onChange={(e) => setEditedPlan({ 
                    ...editedPlan, 
                    price: { ...editedPlan.price, yearly: parseFloat(e.target.value) || 0 }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                <select
                  value={editedPlan.icon}
                  onChange={(e) => setEditedPlan({ ...editedPlan, icon: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {iconOptions.map(option => (
                    <option key={option.name} value={option.name}>{option.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                <select
                  value={editedPlan.color}
                  onChange={(e) => setEditedPlan({ ...editedPlan, color: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {colorOptions.map(color => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Call to Action</label>
                <input
                  type="text"
                  value={editedPlan.cta}
                  onChange={(e) => setEditedPlan({ ...editedPlan, cta: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Button text"
                />
              </div>

              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editedPlan.popular}
                    onChange={(e) => setEditedPlan({ ...editedPlan, popular: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Popular Plan</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editedPlan.enabled}
                    onChange={(e) => setEditedPlan({ ...editedPlan, enabled: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Enabled</span>
                </label>
              </div>
            </div>

            {/* Features */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700">Features</label>
                <button
                  onClick={() => addFeature(editedPlan.features, (features) => setEditedPlan({ ...editedPlan, features }))}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  + Add Feature
                </button>
              </div>
              <div className="space-y-2">
                {editedPlan.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => updateFeature(editedPlan.features, index, e.target.value, (features) => setEditedPlan({ ...editedPlan, features }))}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Feature description"
                    />
                    <button
                      onClick={() => removeFeature(editedPlan.features, index, (features) => setEditedPlan({ ...editedPlan, features }))}
                      className="text-red-600 hover:text-red-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Limitations */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700">Limitations (Optional)</label>
                <button
                  onClick={() => addFeature(editedPlan.limitations || [], (limitations) => setEditedPlan({ ...editedPlan, limitations }))}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  + Add Limitation
                </button>
              </div>
              <div className="space-y-2">
                {(editedPlan.limitations || []).map((limitation: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={limitation}
                      onChange={(e) => updateFeature(editedPlan.limitations, index, e.target.value, (limitations) => setEditedPlan({ ...editedPlan, limitations }))}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Limitation description"
                    />
                    <button
                      onClick={() => removeFeature(editedPlan.limitations, index, (limitations) => setEditedPlan({ ...editedPlan, limitations }))}
                      className="text-red-600 hover:text-red-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
            <button
              onClick={() => {
                setEditingPlan(null);
                setShowCreateModal(false);
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={() => isNew ? handleCreatePlan() : handleUpdatePlan(plan.id, editedPlan)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              {isNew ? 'Create Plan' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Pricing Management</h1>
            <p className="mt-2 text-gray-600">Manage subscription plans and pricing tiers</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Plan
          </button>
        </div>
      </div>

      {/* Pricing Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Total Plans</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{plans.length}</p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-blue-100">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Active Plans</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {plans.filter(p => p.enabled).length}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-green-100">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Popular Plan</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {plans.find(p => p.popular)?.name || 'None'}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-purple-100">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">Avg. Price</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                ${Math.round(plans.reduce((sum, p) => sum + p.price.monthly, 0) / plans.length)}
              </p>
            </div>
            <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-orange-100">
              <DollarSign className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Plans Management */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Subscription Plans</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pricing
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Features
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {plans.map((plan, index) => {
                const IconComponent = iconOptions.find(i => i.name === plan.icon)?.icon || Zap;
                return (
                  <tr key={plan.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`h-10 w-10 rounded-lg flex items-center justify-center bg-${plan.color}-100 mr-3`}>
                          <IconComponent className={`h-5 w-5 text-${plan.color}-600`} />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 flex items-center">
                            {plan.name}
                            {plan.popular && (
                              <span className="ml-2 px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded-full">
                                Popular
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">{plan.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div className="font-medium">${plan.price.monthly}/month</div>
                        <div className="text-gray-500">${plan.price.yearly}/year</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {plan.features.length} features
                        <div className="text-xs text-gray-500 mt-1">
                          {plan.features.slice(0, 2).join(', ')}
                          {plan.features.length > 2 && '...'}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        plan.enabled 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {plan.enabled ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => movePlan(plan.id, 'up')}
                          disabled={index === 0}
                          className="text-gray-600 hover:text-gray-900 disabled:opacity-50"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => movePlan(plan.id, 'down')}
                          disabled={index === plans.length - 1}
                          className="text-gray-600 hover:text-gray-900 disabled:opacity-50"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setEditingPlan(plan)}
                          className="text-blue-600 hover:text-blue-900"
                          title="Edit Plan"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleTogglePlan(plan.id)}
                          className={plan.enabled ? 'text-yellow-600 hover:text-yellow-900' : 'text-green-600 hover:text-green-900'}
                          title={plan.enabled ? 'Disable Plan' : 'Enable Plan'}
                        >
                          {plan.enabled ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </button>
                        <button
                          onClick={() => {
                            const planToCopy = plans.find(p => p.id === plan.id);
                            if (planToCopy) {
                              const duplicatedPlan = {
                                ...planToCopy,
                                id: `${planToCopy.id}-copy-${Date.now()}`,
                                name: `${planToCopy.name} (Copy)`,
                                enabled: false
                              };
                              addPlan(duplicatedPlan);
                              alert(`✅ Plan "${planToCopy.name}" duplicated successfully!`);
                            }
                          }}
                          className="text-purple-600 hover:text-purple-900"
                          title="Duplicate Plan"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeletePlan(plan.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete Plan"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Plan Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Live Preview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.filter(p => p.enabled).map((plan) => {
            const IconComponent = iconOptions.find(i => i.name === plan.icon)?.icon || Zap;
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-xl shadow-lg border-2 transition-all duration-300 ${
                  plan.popular ? 'border-purple-500 scale-105' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-full text-xs font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className={`h-12 w-12 bg-gradient-to-r from-${plan.color}-100 to-${plan.color}-200 rounded-xl flex items-center justify-center mb-4`}>
                    <IconComponent className={`h-6 w-6 text-${plan.color}-600`} />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>

                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold text-gray-900">
                        ${plan.price.monthly}
                      </span>
                      {plan.price.monthly > 0 && (
                        <span className="text-gray-500 ml-1">/month</span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {plan.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                    {plan.features.length > 4 && (
                      <li className="text-xs text-gray-500">
                        +{plan.features.length - 4} more features
                      </li>
                    )}
                  </ul>

                  <button
                    className={`w-full py-2 px-4 rounded-lg font-medium text-center transition-all duration-200 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
                        : plan.id === 'free'
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modals */}
      {editingPlan && renderPlanEditor(editingPlan)}
      {showCreateModal && renderPlanEditor(newPlan, true)}
    </div>
  );
};

export default AdminPricing;