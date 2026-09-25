declare const identifierBrand: unique symbol

/**
 * A string identifier that only compares equal to identifiers of the same
 * kind. Keeps a `ProjectId` from being passed where a `SectionId` belongs
 * once these ids start arriving from a remote source and stop being literals
 * we can eyeball.
 *
 * The brand is erased at runtime, so branded ids serialize through
 * `getStaticProps` as plain strings.
 */
export type Identifier<TBrand extends string> = string & {
  readonly [identifierBrand]: TBrand
}

function brand<TBrand extends string>(value: string): Identifier<TBrand> {
  return value as Identifier<TBrand>
}

export type SectionId = Identifier<'Section'>
export type ProjectId = Identifier<'Project'>
export type CapabilityId = Identifier<'Capability'>
export type MilestoneId = Identifier<'Milestone'>
export type StackGroupId = Identifier<'StackGroup'>
export type ContactChannelId = Identifier<'ContactChannel'>
export type FigureId = Identifier<'Figure'>
export type ProfileLinkId = Identifier<'ProfileLink'>
export type FactId = Identifier<'Fact'>
export type StatId = Identifier<'Stat'>
export type TagId = Identifier<'Tag'>
export type ArtifactId = Identifier<'Artifact'>

export const sectionId = (value: string): SectionId => brand(value)
export const projectId = (value: string): ProjectId => brand(value)
export const capabilityId = (value: string): CapabilityId => brand(value)
export const milestoneId = (value: string): MilestoneId => brand(value)
export const stackGroupId = (value: string): StackGroupId => brand(value)
export const contactChannelId = (value: string): ContactChannelId => brand(value)
export const figureId = (value: string): FigureId => brand(value)
export const profileLinkId = (value: string): ProfileLinkId => brand(value)
export const factId = (value: string): FactId => brand(value)
export const statId = (value: string): StatId => brand(value)
export const tagId = (value: string): TagId => brand(value)
export const artifactId = (value: string): ArtifactId => brand(value)
