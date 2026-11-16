import { IsString, Matches } from 'class-validator'

export class CreateJournalEntryDto {
  @IsString()
  @Matches(/\S/u, { message: 'content must contain at least one non-whitespace character' })
  content!: string;
}