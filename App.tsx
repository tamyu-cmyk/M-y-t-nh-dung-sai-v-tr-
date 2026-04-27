/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, RotateCcw, Info, CheckCircle2, AlertCircle } from 'lucide-react';

export default function App() {
  const [targetX, setTargetX] = useState<string>('');
  const [actualX, setActualX] = useState<string>('');
  const [targetY, setTargetY] = useState<string>('');
  const [actualY, setActualY] = useState<string>('');

  const calculations = useMemo(() => {
    const tx = parseFloat(targetX);
    const ax = parseFloat(actualX);
    const ty = parseFloat(targetY);
    const ay = parseFloat(actualY);

    if (isNaN(tx) || isNaN(ax) || isNaN(ty) || isNaN(ay)) return null;

    const deltaX = tx - ax;
    const deltaY = ty - ay;
    const positionTolerance = Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2)) * 2;

    return {
      deltaX: deltaX.toFixed(3),
      deltaY: deltaY.toFixed(3),
      result: positionTolerance.toFixed(3),
    };
  }, [targetX, actualX, targetY, actualY]);

  const handleReset = () => {
    setTargetX('');
    setActualX('');
    setTargetY('');
    setActualY('');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center p-4 sm:p-8 font-sans transition-colors duration-500">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md text-center mb-8"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-2xl mb-4 shadow-lg shadow-blue-200">
          <Calculator className="text-white w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Máy Tính Dung Sai</h1>
        <p className="text-gray-500 text-sm mt-1">Tính toán vị trí thực tế so với bản vẽ</p>
      </motion.header>

      {/* Main Content Card */}
      <motion.main 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden"
      >
        <div className="p-6 space-y-6">
          {/* Inputs Section */}
          <div className="space-y-6">
            {/* X Dimension Group */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
                <span className="w-6 h-[1px] bg-gray-200" />
                Trục X (mm)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-medium ml-1">Bản vẽ (X)</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="0.000"
                    value={targetX}
                    onChange={(e) => setTargetX(e.target.value)}
                    className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-gray-900 font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                    id="targetX"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-medium ml-1">Thực tế (X')</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="0.000"
                    value={actualX}
                    onChange={(e) => setActualX(e.target.value)}
                    className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-gray-900 font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                    id="actualX"
                  />
                </div>
              </div>
            </div>

            {/* Y Dimension Group */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
                <span className="w-6 h-[1px] bg-gray-200" />
                Trục Y (mm)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-medium ml-1">Bản vẽ (Y)</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="0.000"
                    value={targetY}
                    onChange={(e) => setTargetY(e.target.value)}
                    className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-gray-900 font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                    id="targetY"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-medium ml-1">Thực tế (Y')</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="0.000"
                    value={actualY}
                    onChange={(e) => setActualY(e.target.value)}
                    className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-gray-900 font-mono focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-300"
                    id="actualY"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <AnimatePresence mode="wait">
            {calculations ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-blue-50 rounded-2xl p-5 border border-blue-100 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-tight">Kết quả tính toán</span>
                  <div className="flex items-center gap-1.5 text-[10px] text-blue-500 font-medium font-mono">
                    <CheckCircle2 className="w-3 h-3" />
                    Hợp lệ
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/60 p-3 rounded-lg backdrop-blur-sm border border-white">
                    <p className="text-[10px] text-gray-500 mb-1">Độ lệch ΔX</p>
                    <p className="text-lg font-mono font-bold text-gray-900">{calculations.deltaX}</p>
                  </div>
                  <div className="bg-white/60 p-3 rounded-lg backdrop-blur-sm border border-white">
                    <p className="text-[10px] text-gray-500 mb-1">Độ lệch ΔY</p>
                    <p className="text-lg font-mono font-bold text-gray-900">{calculations.deltaY}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-[10px] text-blue-600/70 font-semibold mb-1 uppercase tracking-wider">Dung sai vị trí (Position Tolerance)</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-4xl font-mono font-extrabold text-blue-700 tracking-tighter">
                      {calculations.result}
                    </p>
                    <span className="text-sm font-bold text-blue-400">mm</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="missing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex flex-col items-center justify-center text-center space-y-2 border-dashed"
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-1">
                  <AlertCircle className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-500">Chưa đủ dữ liệu</p>
                <p className="text-[10px] text-gray-400">Vui lòng điền tất cả các thông số bên trên</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all active:scale-[0.98] id-reset-button"
          >
            <RotateCcw className="w-4 h-4" />
            Làm mới tất cả
          </button>
        </div>
      </motion.main>

      {/* Formula Info */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-md mt-10 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <Info className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Công thức áp dụng</h2>
        </div>
        
        <div className="space-y-4 font-mono text-[11px] leading-relaxed text-gray-600">
          <div className="bg-gray-50 p-3 rounded-xl space-y-1.5 border border-gray-100">
            <p><span className="text-orange-600 font-bold">ΔX</span> = Bản vẽ X - Thực tế X'</p>
            <p><span className="text-orange-600 font-bold">ΔY</span> = Bản vẽ Y - Thực tế Y'</p>
          </div>
          
          <div className="flex items-center gap-3 bg-gray-900 p-4 rounded-xl text-white overflow-x-auto whitespace-nowrap">
            <span className="text-gray-400">Vị trí = </span>
            <span className="text-blue-400 font-bold tracking-widest italic">√ (ΔX² + ΔY²) × 2</span>
          </div>
          
          <p className="text-gray-400 text-[10px] leading-normal italic px-1 pt-1">
            * Công thức này xác định độ lệch của điểm thực tế so với vị trí lý tưởng trên mặt phẳng.
          </p>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="mt-12 mb-8 text-center">
        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Mechanical Tolerance Tool • 2024</p>
      </footer>
    </div>
  );
}
