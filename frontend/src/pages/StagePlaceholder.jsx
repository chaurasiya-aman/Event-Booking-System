import PageHeader from '../components/common/PageHeader'

function StagePlaceholder({ title, description }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Evently"
        title={title}
        description={description}
      />
      <div className="rounded-2xl border border-border bg-white p-8 text-sm text-muted-text shadow-sm">
        This stage of the interface is ready to be connected to the upcoming implementation stage.
      </div>
    </div>
  )
}

export default StagePlaceholder
