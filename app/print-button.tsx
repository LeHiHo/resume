"use client"

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()}>
      {label} 인쇄 · PDF 저장
    </button>
  )
}
