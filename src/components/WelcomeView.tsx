import React, { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  ClipboardCheck,
  History,
  Play,
  ShieldCheck,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import { CLINIC_REFERRAL_INFO, RED_FLAG_QUESTIONS } from '../data/ndiScale';
import { NDIAssessmentResult, TrainingSessionRecord } from '../types/clinical';

interface WelcomeViewProps {
  latestNDI: NDIAssessmentResult | null;
  trainingCount: number;
  recentTraining: TrainingSessionRecord | null;
  isLockedBySevereNDI: boolean;
  onStartFresh: () => void;
  onViewLastResult: () => void;
  onOpenHistory: () => void;
  onQuickStartMcKenzie: () => void;
  onQuickStartDaily: () => void;
  onQuickRedFlagTriggered: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  latestNDI,
  trainingCount,
  recentTraining,
  isLockedBySevereNDI,
  onStartFresh,
  onViewLastResult,
  onOpenHistory,
  onQuickStartMcKenzie,
  onQuickStartDaily,
  onQuickRedFlagTriggered,
}) => {
  const [quickTarget, setQuickTarget] = useState<'mckenzie' | 'daily' | null>(null);

  const handleConfirmSafe = () => {
    const target = quickTarget;
    setQuickTarget(null);
    if (target === 'mckenzie') {
      onQuickStartMcKenzie();
    } else if (target === 'daily') {
      onQuickStartDaily();
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Card */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E3DFD6] bg-white/95 p-6 sm:p-8 shadow-[0_12px_36px_rgba(31,41,38,0.05)]">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#2C6E58]/8 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[#C98643]/8 blur-2xl" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBE1D5] bg-[#EDF6F1] px-3 py-1 text-xs font-medium text-[#215A46]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>打开即用 · 无需注册登录 · 慢节拍临床序列引导</span>
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#1A2622] leading-snug">
            循序舒颈 · 麦肯基训练与 NDI 评估
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52605B]">
            不是“随便转脖子”或“米字操”，也不是追求速度与幅度的闯关打怪。支持
            <span className="font-semibold text-[#235946]">红旗安全筛查 → NDI 功能分层 → 坐位麦肯基临床序列节拍引导</span>
            ，也可确认安全后直接进入训练。
          </p>

          {/* Primary & Instant Direct Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onStartFresh}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#2C6E58] px-6 py-3.5 text-base font-semibold text-white shadow-[0_6px_18px_rgba(44,110,88,0.25)] transition hover:bg-[#245C49] active:scale-[0.99] cursor-pointer"
            >
              <span>{latestNDI ? '重新建档与 NDI 评估' : '开始 NDI 评估与分层引导'}</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </button>

            {latestNDI && (
              <button
                type="button"
                onClick={onViewLastResult}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#C6DDD1] bg-[#F2F8F5] px-5 py-3.5 text-sm font-semibold text-[#1F5945] transition hover:bg-[#E5F2EC] cursor-pointer"
              >
                <Activity className="h-4 w-4" />
                <span>查看上次报告（NDI {latestNDI.percentage}%）</span>
              </button>
            )}
          </div>

          {/* Direct Quick-Start Bar */}
          {!isLockedBySevereNDI && (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setQuickTarget('mckenzie')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D4E3DB] bg-[#F7FBF9] px-4 py-3 text-sm font-semibold text-[#215946] transition hover:border-[#2C6E58] hover:bg-[#ECF6F1] cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>免填表 · 直接进入麦肯基序列训练</span>
              </button>
              <button
                type="button"
                onClick={() => setQuickTarget('daily')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#EADBC6] bg-[#FDF9F2] px-4 py-3 text-sm font-semibold text-[#945B1F] transition hover:border-[#C98643] hover:bg-[#FCF3E4] cursor-pointer"
              >
                <Wind className="h-4 w-4" />
                <span>免填表 · 开启工位 2 分钟微放松</span>
              </button>
            </div>
          )}

          {latestNDI && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#ECE8DF] bg-[#FAF9F5] px-4 py-3 text-xs text-[#54625D]">
              <div className="flex flex-wrap items-center gap-3">
                <span>
                  最近评估：
                  <strong className="text-[#1F2926]">
                    {latestNDI.levelLabel}（{latestNDI.percentage}%）
                  </strong>
                </span>
                <span className="text-[#C8C3B8]">|</span>
                <span>
                  已完成训练：<strong className="text-[#1F2926]">{trainingCount} 次</strong>
                </span>
                {recentTraining && (
                  <>
                    <span className="text-[#C8C3B8]">|</span>
                    <span>
                      上次疼痛自评：<strong className="text-[#1F2926]">{recentTraining.vasScore}/10 分</strong>
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onOpenHistory}
                className="inline-flex items-center gap-1 font-medium text-[#2C6E58] hover:underline cursor-pointer"
              >
                <History className="h-3.5 w-3.5" />
                <span>查看完整记录</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3-Step Clinical Pathway */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="rounded-2xl border border-[#E6E2D9] bg-white/90 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF5F1] text-[#2C6E58]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#7A8782]">
            STEP 01 · 安全前置
          </div>
          <h2 className="mt-1 text-base font-bold text-[#1F2926]">红旗快筛 + 可选档案</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5C6A65]">
            3 项颈椎红旗征象前置拦截，高风险症状立即提示线下就医；生活习惯信息选填即可快速通过。
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E2D9] bg-white/90 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF4E7] text-[#B87634]">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#7A8782]">
            STEP 02 · 约 3—7 分钟
          </div>
          <h2 className="mt-1 text-base font-bold text-[#1F2926]">原版 NDI 十题评估</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5C6A65]">
            完整保留临床原版 10 题，驾驶题支持“不适用”，按实际完成项自动计算受损指数并输出分层方向。
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E2D9] bg-white/90 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4F7] text-[#2D6278]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#7A8782]">
            STEP 03 · 循序解锁
          </div>
          <h2 className="mt-1 text-base font-bold text-[#1F2926]">序列地图 + 节拍引导</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5C6A65]">
            按“回缩 → 伸展 → 中立放松 → 旋转 → 侧屈(可选)”依次点亮，配动作动画、保持倒计时与 0—10 疼痛自评。
          </p>
        </div>
      </section>

      {/* Clinical Notice */}
      <section className="rounded-2xl border border-[#E5E1D8] bg-[#FAF8F3] p-5 text-xs leading-relaxed text-[#5D6B66] space-y-2">
        <div className="font-semibold text-[#31413B]">临床边界与课题说明</div>
        <p>{CLINIC_REFERRAL_INFO.disclaimer}</p>
        <p>
          <strong>隐私与本地存储：</strong>
          全程无需注册账号或绑定手机号，评估与训练记录仅保存在您的当前设备浏览器中，可随时一键导出 JSON 用于复诊或课题随访。
        </p>
      </section>

      {/* Quick 1-Tap Red-Flag Safety Confirmation Modal for Direct Start */}
      {quickTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2622]/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-[#E4E0D8] bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-[#B83B3B]">
                <AlertOctagon className="h-5 w-5 shrink-0" />
                <h2 className="text-base font-bold text-[#1F2926]">开始前 5 秒安全确认</h2>
              </div>
              <button
                type="button"
                onClick={() => setQuickTarget(null)}
                className="rounded-lg p-1 text-[#7A8782] hover:bg-[#F3F1EC] cursor-pointer"
                aria-label="关闭"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#56645F] leading-relaxed">
              为确保颈椎安全，请确认您当前<strong>不存在</strong>以下任意一种情况：
            </p>

            <ul className="space-y-2 rounded-2xl border border-[#F0D8D5] bg-[#FFF9F8] p-3.5 text-xs sm:text-sm text-[#4F3230]">
              {RED_FLAG_QUESTIONS.map((q, idx) => (
                <li key={q.key} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#B83B3B]">{idx + 1}.</span>
                  <span>{q.question}</span>
                </li>
              ))}
              <li className="flex items-start gap-2">
                <span className="mt-0.5 font-bold text-[#B83B3B]">4.</span>
                <span>当前存在剧烈颈痛或明显影响日常生活的重度疼痛</span>
              </li>
            </ul>

            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleConfirmSafe}
                className="w-full rounded-2xl bg-[#2C6E58] px-5 py-3 text-sm font-semibold text-white hover:bg-[#235947] transition cursor-pointer"
              >
                确认均无上述情况，立即开始
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuickTarget(null);
                  onQuickRedFlagTriggered();
                }}
                className="w-full rounded-2xl border border-[#E8BEBE] bg-[#FDF2F2] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#A12727] hover:bg-[#FCE6E6] transition cursor-pointer"
              >
                我有其中某项情况（查看线下就诊指引）
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
