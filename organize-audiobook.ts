import fs from 'fs';
import path from 'path';

// Define the order of files as they should appear in the audiobook
const fileOrder = [
  'Opening Credits',
  'Introduction',

  // Part I
  'Part I That Bad Person and Poor Me',
  'That Bad Person and Poor Me',
  'One Can Choose Ones Own Life',
  'Your Now Decides the Past',
  'The Important Thing is What Use One Makes of That Equipment',
  'The Real Reason Why One Cant Change',
  'Re-Choose Your Lifestyle',

  // Part II
  'Part II Why Negate Reward and Punishment',
  'Do Not Rebuke and Do Not Praise',
  'Negate Praise-Based Development',
  'Getting Angry and Rebuking Are Synonymous',
  'If There is Punishment, Does the Crime Go Away',
  'Violence in the Name of Communication',
  'Reward Gives Rise to Competition',

  // Part III
  'Part III From the Principle of Competition to the Principle of Cooperation',
  'Respect is Seeing a Person as He is',
  'How Many Close Friends Do You Have',
  'People Never Understand Each Other',
  'Do You Trust Do You Have Confidence',
  'From an Art of Being Loved Towards an Art of Loving',
  'The Objective of Education is Self-Reliance',
  'Self-Reliance is Breaking Away From Me',

  // Part IV
  'Part IV Give, and it Shall Be Given Unto You',
  'All Professions Are Honourable',
  'Why Work Becomes a Life Task',
  'Education is Friendship, Not Work',
  'Have Concern For Other People\'s Concerns',
  'Switch the Subject of Life',
  'First, Believe',
  'The Classroom is a Democratic Nation',
  'Courage Is Contagious and Respect is Contagious Too',

  // Part V
  'Part V Choose a Life You Love',
  'Love is Not Something One Falls Into',
  'Love is a Decision',
  'Love is a Task Accomplished By Two People',
  'To Whom is That Love Directed',
  'People Are Afraid of Loving',
  'There is No Destined One',
  'What is the Goal of Problem Behaviour',
  'That Problem Behaviour is Directed at You',
  'Why a Person Wants to Become a Saviour',
  'How Can One Get Ones Parents Love',
  'Hate Me! Abandon Me!',
  'Life Begins From Incompleteness',
  'Is Adlerian Psychology a Religion',
  'The Disease of the Community',
  'Life is Made Up of Trials of Nothing Days',
  'All Joy is Interpersonal Relationship Joy',
  'Give, and it Shall Be Given Unto You',
  'The Courage to Be Myself',
  'If We Had The Same Kind of Heart and Life',
  'Theres No Magic in Adlerian Psychology',
  'Keeping it Simple',
  'To the Friends Who Will Make a New Era',

  'Afterword',
  'End Credits',
];

interface RenameOperation {
  oldPath: string;
  newPath: string;
  number: number;
}

function organizeAudiobook(sourceDir: string, dryRun = true): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Organizing audiobook in: ${sourceDir}`);
  console.log(`Mode: ${dryRun ? 'DRY RUN (no changes)' : 'LIVE (will rename files)'}`);
  console.log(`${'='.repeat(60)}\n`);

  // Get all MP3 files in the directory
  const files = fs.readdirSync(sourceDir)
    .filter(f => f.endsWith('.mp3'));

  // Build rename operations
  const operations: RenameOperation[] = [];
  const unmatchedFiles: string[] = [];

  fileOrder.forEach((title, index) => {
    const number = index + 1;
    const paddedNumber = number.toString().padStart(2, '0');

    // Find matching file (case-insensitive, flexible matching)
    const matchingFile = files.find(file => {
      const fileTitle = file
        .replace(' - The Courage to Be Happy - Ichiro Kishimi; Fumitake Koga.mp3', '')
        .trim();
      return fileTitle === title;
    });

    if (matchingFile) {
      const oldPath = path.join(sourceDir, matchingFile);
      const newFileName = `${paddedNumber} - ${title}.mp3`;
      const newPath = path.join(sourceDir, newFileName);

      operations.push({ oldPath, newPath, number });
    } else {
      console.warn(`⚠️  Could not find file for: "${title}"`);
    }
  });

  // Find any files that weren't matched
  files.forEach(file => {
    const isMatched = operations.some(op => op.oldPath.endsWith(file));
    if (!isMatched && file !== 'Ichiro Kishimi; Fumitake Koga - The Courage to Be Happy.m3u') {
      unmatchedFiles.push(file);
    }
  });

  // Display summary
  console.log(`📊 Summary:`);
  console.log(`   Total files in order: ${fileOrder.length}`);
  console.log(`   Matched files: ${operations.length}`);
  console.log(`   Unmatched files: ${unmatchedFiles.length}\n`);

  if (unmatchedFiles.length > 0) {
    console.log(`❌ Unmatched files:`);
    unmatchedFiles.forEach(f => console.log(`   - ${f}`));
    console.log('');
  }

  // Display operations
  console.log(`📝 Rename operations:\n`);
  operations.forEach(op => {
    const oldName = path.basename(op.oldPath);
    const newName = path.basename(op.newPath);
    console.log(`${op.number.toString().padStart(2, '0')}. ${oldName}`);
    console.log(`    → ${newName}\n`);
  });

  // Execute renames if not dry run
  if (!dryRun) {
    console.log(`\n🚀 Executing renames...\n`);
    let successCount = 0;
    let errorCount = 0;

    operations.forEach(op => {
      try {
        fs.renameSync(op.oldPath, op.newPath);
        console.log(`✅ Renamed: ${path.basename(op.newPath)}`);
        successCount++;
      } catch (error) {
        console.error(`❌ Error renaming ${path.basename(op.oldPath)}:`, error);
        errorCount++;
      }
    });

    console.log(`\n${'='.repeat(60)}`);
    console.log(`✨ Complete! ${successCount} files renamed, ${errorCount} errors`);
    console.log(`${'='.repeat(60)}\n`);
  } else {
    console.log(`\n💡 This was a dry run. To actually rename files, run:`);
    console.log(`   ts-node organize-audiobook.ts <path-to-folder> --execute\n`);
  }
}

// CLI usage
const args = process.argv.slice(2);
const isDryRun = !args.includes('--execute');

// Remove --execute from args to get the path
const pathArgs = args.filter(arg => arg !== '--execute');

// If path provided, use it; otherwise use current directory
const sourceDir = pathArgs.length > 0 ? pathArgs[0] : process.cwd();

if (!fs.existsSync(sourceDir)) {
  console.error(`❌ Directory not found: ${sourceDir}`);
  console.error(`\n💡 Tip: Navigate to your audiobook folder first, then run:`);
  console.error(`   cd "path/to/your/audiobook/folder"`);
  console.error(`   tsx organize-audiobook.ts --execute`);
  process.exit(1);
}

organizeAudiobook(sourceDir, isDryRun);