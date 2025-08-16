"use client";

import { useState, useCallback, useEffect } from "react";
// これに統一（@ は src を指す）
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// ここも修正（@/src/... ではなく @/hooks/...）
import { useLocalDB } from "@/hooks/useLocalDB";

type Op = "+" | "-" | "*" | "/";

export default function Page() {
  const [a, setA] = useState<string>("");
  const [b, setB] = useState<string>("");
  const [op, setOp] = useState<Op>("+");
  const [result, setResult] = useLocalDB<string>("calc:lastResult", "");

  const calc = useCallback(() => {
    const x = parseFloat(a);
    const y = parseFloat(b);

    if (op === "/") {
      if (y === 0) {
        setResult("∞");
        return;
      }
    }
    if (Number.isNaN(x) || Number.isNaN(y)) {
      setResult("NaN");
      return;
    }

    const r =
      op === "+" ? x + y : op === "-" ? x - y : op === "*" ? x * y : x / y;

    setResult(Number.isFinite(r) ? String(r) : "NaN");
  }, [a, b, op, setResult]);

  // Enter キーで計算
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") calc();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [calc]);

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Day 01 - シンプル電卓</h1>

      <Card>
        <CardHeader>
          <CardTitle>計算</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <label className="sr-only" htmlFor="a">
              数値A
            </label>
            <Input
              id="a"
              inputMode="decimal"
              placeholder="A"
              value={a}
              onChange={(e) => setA(e.target.value)}
            />

            <label className="sr-only" htmlFor="op">
              演算子
            </label>
            <select
              id="op"
              className="rounded-md border bg-white/5 border-white/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={op}
              onChange={(e) => setOp(e.target.value as Op)}
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>

            <label className="sr-only" htmlFor="b">
              数値B
            </label>
            <Input
              id="b"
              inputMode="decimal"
              placeholder="B"
              value={b}
              onChange={(e) => setB(e.target.value)}
            />

            <Button onClick={calc} aria-label="計算する">
              =
            </Button>
          </div>

          <div className="text-lg">
            結果：<strong>{result || "（未計算）"}</strong>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>今日の学びメモ（例）</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-1">
          <p>・空文字は parseFloat で NaN になる → 表示ロジックで特別扱い。</p>
          <p>・0 除算は先に分岐すると読みやすい。</p>
          <p>・useLocalDB で結果の保存/復元を共通化できる。</p>
        </CardContent>
      </Card>
    </div>
  );
}
