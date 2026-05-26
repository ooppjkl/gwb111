import { FileText, CheckCircle, Palette, Rocket } from 'lucide-react';

const steps = [
  { icon: FileText, title: '在线申请', desc: '提交基础资料与联系方式' },
  { icon: CheckCircle, title: '资质审核', desc: '1-3个工作日内完成审核' },
  { icon: Palette, title: '店铺装修', desc: '上传商品并配置经营信息' },
  { icon: Rocket, title: '正式上线', desc: '开启您的极速点餐之旅' },
];

export function ProcessSteps() {
  return (
    <div className="bg-white rounded-2xl mx-3 p-4 -mt-16 relative z-10 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-800">入驻流程</h3>
        <span className="text-primary text-sm">申请仅需 5 分钟</span>
      </div>
      
      <div className="relative">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="flex gap-4 mb-6 last:mb-0">
              <div className="relative flex flex-col items-center">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center z-10">
                  <Icon size={18} className="text-primary" />
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute top-10 w-0.5 h-12 bg-gray-200" />
                )}
              </div>
              
              <div className="flex-1 pb-4">
                <h4 className="font-bold text-gray-800">{step.title}</h4>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}