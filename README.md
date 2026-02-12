# Audiobook Organizer

Rename and organize "The Courage to Be Happy" audiobook files in the correct order.

## Features

- ✅ Renames files with numbered prefixes (01, 02, 03...)
- ✅ Organizes in logical book order (Opening → Parts I-V → Afterword → End)
- ✅ Dry-run mode to preview changes before executing
- ✅ Preserves original chapter titles
- ✅ Shows unmatched files for manual handling

## Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Preview Changes (Dry Run)

```bash
# Preview changes in your audiobook folder
pnpm organize "C:/path/to/your/audiobook/folder"

# Or if you're already in the folder
pnpm organize
```

### 3. Execute Rename

```bash
# Actually rename the files
pnpm organize:execute "C:/path/to/your/audiobook/folder"
```

## Usage Examples

### Windows (Git Bash)
```bash
# Dry run
pnpm organize ~/Downloads/FDM/"The Courage to Be Happy"

# Execute
pnpm organize:execute ~/Downloads/FDM/"The Courage to Be Happy"
```

### Using tsx directly
```bash
# Dry run
tsx organize-audiobook.ts "path/to/folder"

# Execute
tsx organize-audiobook.ts "path/to/folder" --execute
```

## Output Format

Files will be renamed as:
```
01 - Opening Credits.mp3
02 - Introduction.mp3
03 - Part I That Bad Person and Poor Me.mp3
04 - That Bad Person and Poor Me.mp3
...
59 - Afterword.mp3
60 - End Credits.mp3
```

## File Order

The script organizes files in this structure:

1. **Opening Credits**
2. **Introduction**
3. **Part I: That Bad Person and Poor Me** (7 chapters)
4. **Part II: Why Negate Reward and Punishment** (6 chapters)
5. **Part III: From Competition to Cooperation** (7 chapters)
6. **Part IV: Give, and it Shall Be Given** (8 chapters)
7. **Part V: Choose a Life You Love** (24 chapters)
8. **Afterword**
9. **End Credits**

## Customizing the Order

If you need to adjust the order, edit the `fileOrder` array in `organize-audiobook.ts`:

```typescript
const fileOrder = [
  'Opening Credits',
  'Introduction',
  // ... add or reorder chapters here
];
```

## Safety Features

- **Dry run by default**: Preview all changes before committing
- **Unmatched file detection**: Shows files that couldn't be matched
- **Error handling**: Reports any issues during renaming
- **No data loss**: Only renames, doesn't delete files

## Troubleshooting

### "Could not find file for: ..." warnings
Some chapters might not match exactly. Check:
- File still has the original format: `[Title] - The Courage to Be Happy - Ichiro Kishimi; Fumitake Koga.mp3`
- Title matches exactly (including apostrophes, spelling)

### Files not in expected order
You may need to adjust the `fileOrder` array to match your specific audiobook version.

## Notes

- The `.m3u` playlist file is ignored during renaming
- Original file suffix ` - The Courage to Be Happy - Ichiro Kishimi; Fumitake Koga.mp3` is removed
- Files are numbered with zero-padding (01, 02, ... 59, 60)
