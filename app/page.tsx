"use client";

import { useState } from "react";
import {
  SolarTime,
  Gender,
  DefaultEightCharProvider,
  HeavenStem,
  EarthBranch,
} from "tyme4ts";

interface BaZiResult {
  year: {
    heavenStem: string;
    earthBranch: string;
  };
  month: {
    heavenStem: string;
    earthBranch: string;
  };
  day: {
    heavenStem: string;
    earthBranch: string;
  };
  hour: {
    heavenStem: string;
    earthBranch: string;
  };
  gender: string;
  solarDate: string;
  lunarDate: string;
}

export default function Home() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [gender, setGender] = useState("male");
  const [result, setResult] = useState<BaZiResult | null>(null);
  const [loading, setLoading] = useState(false);

  const calculateBaZi = async () => {
    if (!birthDate) {
      alert("请选择出生日期");
      return;
    }

    setLoading(true);
    try {
      // 解析出生日期和时间
      const [year, month, day] = birthDate.split("-").map(Number);
      const birthHour = birthTime ? parseInt(birthTime.split(":")[0]) : 12;
      const birthMinute = birthTime ? parseInt(birthTime.split(":")[1]) : 0;
      
      // 创建阳历日期时间
      const solarTime = SolarTime.fromYmdHms(year, month, day, birthHour, birthMinute, 0);

      // 获取对应的阴历日期
      const solarDay = solarTime.getSolarDay();
      const lunarDay = solarDay.getLunarDay();
      const lunarYear = lunarDay.getYear();
      const lunarMonth = lunarDay.getMonth();
      const lunarDayNum = lunarDay.getDay();

      // 使用默认八字提供者创建八字对象
      const genderEnum = gender === "male" ? Gender.MALE : Gender.FEMALE;
      const provider = new DefaultEightCharProvider();
      const eightChar = provider.getEightChar(solarTime, genderEnum);

      // 获取年月日时柱
      const yearPillar = eightChar.getYear();
      const monthPillar = eightChar.getMonth();
      const dayPillar = eightChar.getDay();
      const hourPillar = eightChar.getHour();

      const baZiResult: BaZiResult = {
        year: {
          heavenStem: yearPillar.getHeavenStem().getName(),
          earthBranch: yearPillar.getEarthBranch().getName(),
        },
        month: {
          heavenStem: monthPillar.getHeavenStem().getName(),
          earthBranch: monthPillar.getEarthBranch().getName(),
        },
        day: {
          heavenStem: dayPillar.getHeavenStem().getName(),
          earthBranch: dayPillar.getEarthBranch().getName(),
        },
        hour: {
          heavenStem: hourPillar.getHeavenStem().getName(),
          earthBranch: hourPillar.getEarthBranch().getName(),
        },
        gender: gender === "male" ? "男" : "女",
        solarDate: `${solarTime.getYear()}年${solarTime.getMonth()}月${solarTime.getDay()}日 ${solarTime.getHour()}:${solarTime.getMinute().toString().padStart(2, '0')}`,
        lunarDate: `${lunarYear.getYear()}年${lunarMonth.getMonth()}月${lunarDayNum}日`,
      };

      setResult(baZiResult);
    } catch (error) {
      console.error("计算八字时出错:", error);
      alert("计算八字时出错，请检查输入的日期是否正确");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setBirthDate("");
    setBirthTime("");
    setGender("male");
    setResult(null);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center gap-8 py-32 px-16 bg-white dark:bg-black">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-4">
            八字排盘系统
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            输入您的出生日期和时间，获取详细的八字信息
          </p>
        </div>

        <div className="w-full max-w-2xl bg-gray-50 dark:bg-gray-900 rounded-lg p-8 shadow-lg">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                出生日期
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                出生时间（可选）
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                性别
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="male"
                    checked={gender === "male"}
                    onChange={(e) => setGender(e.target.value)}
                    className="mr-2"
                  />
                  男
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="female"
                    checked={gender === "female"}
                    onChange={(e) => setGender(e.target.value)}
                    className="mr-2"
                  />
                  女
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={calculateBaZi}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-md transition-colors"
              >
                {loading ? "计算中..." : "计算八字"}
              </button>
              <button
                onClick={resetForm}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
              >
                重置
              </button>
            </div>
          </div>
        </div>

        {result && (
          <div className="w-full max-w-2xl bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-gray-200">
              八字排盘结果
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="text-center">
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                  性别：{result.gender}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  阳历：{result.solarDate}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  阴历：{result.lunarDate}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                <h3 className="text-lg font-semibold text-center mb-3 text-gray-800 dark:text-gray-200">年柱</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
                    {result.year.heavenStem}{result.year.earthBranch}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {result.year.heavenStem} {result.year.earthBranch}
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                <h3 className="text-lg font-semibold text-center mb-3 text-gray-800 dark:text-gray-200">月柱</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                    {result.month.heavenStem}{result.month.earthBranch}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {result.month.heavenStem} {result.month.earthBranch}
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                <h3 className="text-lg font-semibold text-center mb-3 text-gray-800 dark:text-gray-200">日柱</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                    {result.day.heavenStem}{result.day.earthBranch}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {result.day.heavenStem} {result.day.earthBranch}
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                <h3 className="text-lg font-semibold text-center mb-3 text-gray-800 dark:text-gray-200">时柱</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                    {result.hour.heavenStem}{result.hour.earthBranch}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {result.hour.heavenStem} {result.hour.earthBranch}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                八字：{result.year.heavenStem}{result.year.earthBranch} {result.month.heavenStem}{result.month.earthBranch} {result.day.heavenStem}{result.day.earthBranch} {result.hour.heavenStem}{result.hour.earthBranch}
              </p>
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            基于 tyme4ts 强大的日历算法，提供准确的八字排盘服务
          </p>
        </div>
      </main>
    </div>
  );
}