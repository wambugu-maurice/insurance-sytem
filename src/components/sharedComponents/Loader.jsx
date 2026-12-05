import { Spinner } from "@/components/ui/spinner"

export function SpinnerSize() {
  return (
    <div className="flex h-screen justify-center items-center gap-6">
      <div className="flex justify-center items-center gap-6">
        <Spinner className="size-8 flex justify-center items-center gap-6" />
      </div>
    </div>
  )
}
