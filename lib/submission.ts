export type Submission = {
  id: number
  name: string
  email: string
  password: string
  picture: string
  submittedAt: string
}

export type CreateSubmissionInput = {
  name: string
  email: string
  password: string
  picture: string
}
