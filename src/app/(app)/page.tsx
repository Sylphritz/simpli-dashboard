import { Button } from '@/components/ui/Button'
import { GlassPanel } from '@/components/ui/GlassPanel'
import PlusIcon from '@material-symbols/svg-400/sharp/add-fill.svg'
import CloseIcon from '@material-symbols/svg-400/sharp/close-fill.svg'
import DeleteIcon from '@material-symbols/svg-400/sharp/delete-fill.svg'

export default function Home() {
  return (
    <div className="flex flex-col gap-4 px-4 py-0 w-full">
      <div className="flex gap-4 justify-between *:flex-1 w-full flex-wrap items-start">
        <GlassPanel className="max-w-1/4">
          <h2 className="text-xs uppercase tracking-wider opacity-60">Menu</h2>
          <div className="flex flex-col gap-2">
            <Button href="" size="small" trailing={<CloseIcon className="size-3" />}>
              Close
            </Button>
            <Button href="" size="medium" leading={<DeleteIcon className="size-4" />}>
              Trash
            </Button>
            <Button href="" size="large" leading={<PlusIcon className="size-6" />} variant="text">
              Add Shortcut
            </Button>
            <Button
              href=""
              fullWidth
              leading={<PlusIcon className="size-4" />}
              trailing={<CloseIcon className="size-4" />}
            >
              Home
            </Button>
          </div>
        </GlassPanel>
        <GlassPanel>
          <h2 className="text-xs uppercase tracking-wider opacity-60">Shortcuts</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse
            lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum
            ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin
            porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit
            amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a,
            enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum
            bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim.
            Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus
            orci luctus et ultrices posuere cubilia Curae; Aliquam nibh. Mauris ac mauris sed pede
            pellentesque fermentum. Maecenas adipiscing ante non diam sodales hendrerit.
          </p>
          <div>
            <Button href="/shortcuts" target="_blank" leading={<PlusIcon className="size-6" />}>
              Shortcuts
            </Button>
          </div>
        </GlassPanel>
      </div>
      <Button href="" className="min-h-20 backdrop-blur-2xl" variant="outlined" fullWidth>
        Home
      </Button>
    </div>
  )
}
