'use client';

import { Upload, Building, Phone } from 'lucide-react';
import { useState } from 'react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

export function RegistrationForm() {
  const [storeName, setStoreName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = () => {
    alert('提交成功！招商经理将在24小时内与您联系');
  };

  return (
    <div className="bg-white rounded-2xl mx-3 p-4 mt-4 shadow-sm">
      <h3 className="font-bold text-gray-800 mb-2">在线意向登记</h3>
      <p className="text-gray-500 text-sm mb-4">我们的招商经理将在24小时内与您联系</p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">店铺名称</label>
          <Input
            placeholder="请填写您的招牌名称"
            value={storeName}
            onChange={setStoreName}
            prefix={<Building size={16} />}
          />
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">联系电话</label>
          <Input
            type="tel"
            placeholder="请输入您的常用手机号"
            value={phone}
            onChange={setPhone}
            prefix={<Phone size={16} />}
          />
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">上传执照照片(可选)</label>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-primary transition-colors">
            <Upload size={32} className="mx-auto text-gray-400 mb-2" />
            <p className="text-gray-500 text-sm">点击或拖拽上传营业执照</p>
          </div>
        </div>
        
        <Button onClick={handleSubmit} className="w-full">
          立即申请入驻
        </Button>
      </div>
    </div>
  );
}