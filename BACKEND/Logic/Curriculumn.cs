


using System.Text.Json;
using BZTEHUB.Backend.Dtos;
using Npgsql;

public class Curriculumn
{
    private readonly DataBaseService db;

    public Curriculumn(DataBaseService db)
    {
        this.db = db;
    }

    public async Task<List<CurriculumnResultDto>> AddCurriculumn(int UserId, CurriculumnListDto curriculumns)
    {
        if (curriculumns?.curriculumnDtos == null || curriculumns.curriculumnDtos.Count == 0)
        {
            throw new AppError(400, "چیزی برای افزودن وجود ندارد");
        }

        var IsMoreThanFive = curriculumns.curriculumnDtos.GroupBy(item => item.day_of_class).Any(group => group.Count() > 5);

        if (IsMoreThanFive)
        {
            throw new AppError(400, "در یک رور نمی توان بیشتر از 5 کلاس داشت");
        }

        var IsDoubleTypeWeek = curriculumns.curriculumnDtos.GroupBy(item => new
        {
            item.day_of_class,
            item.week_type,
            item.start_class
        }).Any(group => group.Count() > 1);
        

        if (IsDoubleTypeWeek)
        {
            throw new AppError(400, "تداخل در برنامه زمانی وجود دارد");
        }

        var IsHaveTad = curriculumns.curriculumnDtos.GroupBy(item => new 
        {
            item.day_of_class,
            item.start_class
        }).Any(group => group.Any(a => a.week_type == "کامل") && group.Any(b => b.week_type == "زوج" || b.week_type == "فرد"));

        await using NpgsqlConnection connection = db.CreateDataBaseConnection();

        await connection.OpenAsync();

        await using NpgsqlTransaction transaction = await connection.BeginTransactionAsync();

        try
        {
            await using (NpgsqlCommand lockCommand = new NpgsqlCommand(
                "SELECT id FROM users WHERE id = @userid FOR UPDATE",
                connection, transaction))
            {
                lockCommand.Parameters.AddWithValue("userid", UserId);

                object? LockedUserId = await lockCommand.ExecuteScalarAsync();

                if (LockedUserId == null)
                {
                    throw new AppError(404, "کاربر وجود ندارد");
                }
            }
            await using (NpgsqlCommand command3 = new NpgsqlCommand("SELECT EXISTS(SELECT 1 FROM unique_curriculumn WHERE user_id = @userid)", connection, transaction))
            {
                command3.Parameters.AddWithValue("userid", UserId);

                bool IsFound = (bool)(await command3.ExecuteScalarAsync() ?? false);

                if (IsFound)
                {
                    throw new AppError(403, "شما برنامه درسی را قبلا ثبت کرده اید");
                }
            }

            await using (NpgsqlCommand command4 = new NpgsqlCommand("INSERT INTO unique_curriculumn(user_id) VALUES(@userid)", connection, transaction))
            {
                command4.Parameters.AddWithValue("userid", UserId);

                int IsAddSuccessfully = await command4.ExecuteNonQueryAsync();

                if (IsAddSuccessfully == 0)
                {
                    throw new AppError(500, "مشکلی پیش امد. دوباره امتحان کنید");
                }
            }

            List<CurriculumnResultDto> UserCurriculumn = new();

            foreach (CurriculumnDto cr in curriculumns.curriculumnDtos)
            {
                if (UserCurriculumn.Any(Ucr => 
                    Ucr.day_of_class == cr.day_of_class && Ucr.start_class == cr.start_class && Ucr.week_type == cr.week_type
                ))
                {
                    throw new AppError(400, "در این زمان درس وجود دارد");
                }

                

                await using (NpgsqlCommand command4 = new NpgsqlCommand("INSERT INTO curriculum(userid, lesson_name, day_type, day_of_class, start_class, class_loc) VALUES(@userid, @lesson_name, @day_type, @day_of_class, @start_class, @class_loc) RETURNING id, lesson_name, day_of_class,day_type, start_class, class_loc", connection, transaction))
                {
                    command4.Parameters.AddWithValue("userid", UserId);
                    command4.Parameters.AddWithValue("lesson_name", cr.lession_name);
                    command4.Parameters.AddWithValue("day_of_class", cr.day_of_class);
                    command4.Parameters.AddWithValue("day_type", cr.week_type);
                    command4.Parameters.AddWithValue("start_class", cr.start_class);
                    command4.Parameters.AddWithValue("class_loc", cr.class_loc);

                    await using (NpgsqlDataReader reader1 = await command4.ExecuteReaderAsync())
                    {
                        if (!await reader1.ReadAsync())
                        {
                            throw new AppError(500, "مشکلی پیش امد. دوباره امتحان کنید");
                        }
                        UserCurriculumn.Add(new CurriculumnResultDto
                        {
                            Id = reader1.GetInt64(0),
                            lession_name = reader1.GetString(1),
                            day_of_class = reader1.GetString(2),
                            week_type = reader1.GetString(3),
                            start_class = reader1.GetString(4),
                            finish_class = (int.Parse(reader1.GetString(4)) + 2).ToString(),
                            class_loc = reader1.GetInt16(5)
                        }
                        );
                    }
                }
            }


            await transaction.CommitAsync();
            return UserCurriculumn;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }
    public async Task<bool> DeleteOneCurriculumn(int UserId, CurriculumnDeleteDto CRI)
    {
        await using NpgsqlConnection connection = db.CreateDataBaseConnection();

        await connection.OpenAsync();

        await using NpgsqlTransaction transaction = await connection.BeginTransactionAsync();

        try
        {
            await using (NpgsqlCommand lockCommand = new NpgsqlCommand(
                "SELECT id FROM users WHERE id = @userid FOR UPDATE",
                connection, transaction))
            {
                lockCommand.Parameters.AddWithValue("userid", UserId);

                object? LockedUserId = await lockCommand.ExecuteScalarAsync();

                if (LockedUserId == null)
                {
                    throw new AppError(404, "کاربر وجود ندارد");
                }
            }
            await using (NpgsqlCommand command1 = new NpgsqlCommand("DELETE FROM curriculum WHERE userid = @userid AND id = @id", connection, transaction))
            {
                command1.Parameters.AddWithValue("userid", UserId);
                command1.Parameters.AddWithValue("id", CRI.Id);

                int IsChanged = await command1.ExecuteNonQueryAsync();

                if (IsChanged == 0)
                {
                    throw new AppError(404, "این درس وجود ندارد");
                }
            }
            await using (NpgsqlCommand command2 = new NpgsqlCommand("SELECT EXISTS(SELECT 1 FROM curriculum WHERE userid = @userid)", connection, transaction))
            {
                command2.Parameters.AddWithValue("userid", UserId);

                bool IsFound = (bool)(await command2.ExecuteScalarAsync() ?? false);

                if (IsFound)
                {
                    await transaction.CommitAsync();
                    return true;
                }
            }
            await using (NpgsqlCommand command3 = new NpgsqlCommand("DELETE FROM unique_curriculumn WHERE user_id = @userid", connection, transaction))
            {
                command3.Parameters.AddWithValue("userid", UserId);

                int IsChanged = await command3.ExecuteNonQueryAsync();

                if (IsChanged == 0)
                {
                    throw new AppError(500, "مشکلی پیش امد. دوباره امتحان کنید");
                }
            }
            await transaction.CommitAsync();
            return true;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }
    
    public async Task<bool> DeleteAllUserCurriculumn(int UserId)
    {
        await using NpgsqlConnection connection = db.CreateDataBaseConnection();

        await connection.OpenAsync();

        await using NpgsqlTransaction transaction = await connection.BeginTransactionAsync();

        try
        {
            await using (NpgsqlCommand lockCommand = new NpgsqlCommand(
                "SELECT id FROM users WHERE id = @userid FOR UPDATE",
                connection, transaction))
            {
                lockCommand.Parameters.AddWithValue("userid", UserId);

                object? LockedUserId = await lockCommand.ExecuteScalarAsync();

                if (LockedUserId == null)
                {
                    throw new AppError(404, "کاربر وجود ندارد");
                }
            }
            await using (NpgsqlCommand command1 = new NpgsqlCommand("DELETE FROM curriculum WHERE userid = @userid", connection, transaction))
            {
                command1.Parameters.AddWithValue("userid", UserId);

                int IsChanged = await command1.ExecuteNonQueryAsync();

                if (IsChanged == 0)
                {
                    throw new AppError(404, "برنامه درسی ای وجود ندارد");
                }
            }
            await using (NpgsqlCommand command2 = new NpgsqlCommand("DELETE FROM unique_curriculumn WHERE user_id = @userid", connection, transaction))
            {
                command2.Parameters.AddWithValue("userid", UserId);

                int IsChanged = await command2.ExecuteNonQueryAsync();

                if (IsChanged == 0)
                {
                    throw new AppError(500, "مشکلی پیش امد. دوباره امتحان کنید");
                }
            }
            await transaction.CommitAsync();
            return true;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }
    public async Task<bool> EditUserCurriculumn(int UserId, CurriculumnEditDto CRE) 
    {
        List<string> Updates = new();

        if (!string.IsNullOrWhiteSpace(CRE.lession_name))
        {
            Updates.Add(
                "lesson_name = @lesson_name"
            );
        }
        if (!string.IsNullOrWhiteSpace(CRE.day_of_class))
        {
            Updates.Add(
                "day_of_class = @day_of_class" 
            );   
        }
        if (!string.IsNullOrWhiteSpace(CRE.start_class))
        {
            Updates.Add(
                "start_class = @start_class"
            );
        }
        if (!string.IsNullOrWhiteSpace(CRE.week_type))
        {
            Updates.Add(
                "day_type = @week_type"
            );
        }
        if (CRE.class_loc.HasValue)
        {
            Updates.Add(
                "class_loc = @class_loc"
            );
        }

        if (Updates.Count == 0)
        {
            throw new AppError(400, "جیزی برای اپدیت ارسال نشده");
        }

        var options = new JsonSerializerOptions
        {
            WriteIndented = true,
            Encoder = System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping
        };


        await using NpgsqlConnection connection = db.CreateDataBaseConnection();

        await connection.OpenAsync();

        await using NpgsqlTransaction transaction = await connection.BeginTransactionAsync();

        try
        {
            await using (NpgsqlCommand command3 = new NpgsqlCommand("SELECT 1 FROM users WHERE id = @userid FOR UPDATE", connection, transaction))
            {
                command3.Parameters.AddWithValue("userid", UserId);

                Object? IsFound = await command3.ExecuteScalarAsync();

                if (IsFound == null)
                {
                    throw new AppError(404, "ثبت نام نکرده اید");
                }
            }

            string day_of_class = string.Empty;
            string start_class = string.Empty;
            string week_type = string.Empty;

            await using (NpgsqlCommand command1 = new NpgsqlCommand("SELECT day_of_class, start_class, day_type FROM curriculum WHERE userid = @userid AND id = @id", connection, transaction))
            {
                command1.Parameters.AddWithValue("userid", UserId);
                command1.Parameters.AddWithValue("id", CRE.Id);

                await using (NpgsqlDataReader reader1 = await command1.ExecuteReaderAsync())
                {
                    if (!await reader1.ReadAsync())
                    {
                        throw new AppError(500, "شما برنامه درسی ندارید");
                    }

                    day_of_class = reader1.GetString(0);
                    start_class = reader1.GetString(1);
                    week_type = reader1.GetString(2);
                }
            }

            string NewDayOfClass = string.IsNullOrWhiteSpace(CRE.day_of_class) ? day_of_class : CRE.day_of_class;
            string NewStartClass = string.IsNullOrWhiteSpace(CRE.start_class) ? start_class : CRE.start_class;
            string NewWeekType = string.IsNullOrWhiteSpace(CRE.week_type) ? week_type : CRE.week_type;

            await using (NpgsqlCommand command = new NpgsqlCommand("SELECT 1 FROM curriculum WHERE userid = @userid AND id != @id AND day_of_class = @day AND start_class = @start AND (day_type = @week OR day_type = 'کامل' OR @week = 'کامل') LIMIT 1", connection, transaction))
            {
                command.Parameters.AddWithValue("userid", UserId);
                command.Parameters.AddWithValue("id", CRE.Id);
                command.Parameters.AddWithValue("day", NewDayOfClass);
                command.Parameters.AddWithValue("start", NewStartClass);
                command.Parameters.AddWithValue("week", NewWeekType);

                Object? isFound = await command.ExecuteScalarAsync();

                if (isFound != null)
                {
                    throw new AppError(400, "در این زمان درس وجود دارد");
                }

            }


            await using (NpgsqlCommand command2 = new NpgsqlCommand($"UPDATE curriculum SET {string.Join(", ", Updates)} WHERE userid = @userid AND id = @id", connection, transaction))
            {
                if (!string.IsNullOrWhiteSpace(CRE.lession_name))
                {
                    command2.Parameters.AddWithValue("lesson_name", CRE.lession_name);
                }
                if (!string.IsNullOrWhiteSpace(CRE.day_of_class))
                {
                    command2.Parameters.AddWithValue("day_of_class", CRE.day_of_class);
                }
                if (!string.IsNullOrWhiteSpace(CRE.week_type))
                {
                    command2.Parameters.AddWithValue("week_type", CRE.week_type);
                }
                if (!string.IsNullOrWhiteSpace(CRE.start_class))
                {
                    command2.Parameters.AddWithValue("start_class", CRE.start_class);
                }
                if (CRE.class_loc.HasValue)
                {
                    command2.Parameters.AddWithValue("class_loc", CRE.class_loc);
                }
                

                command2.Parameters.AddWithValue("userid", UserId);
                command2.Parameters.AddWithValue("id", CRE.Id);

                int IsChanged = await command2.ExecuteNonQueryAsync();

                if (IsChanged == 0)
                {
                    throw new AppError(404, "این درس وجود ندارد");
                }
            }
            await transaction.CommitAsync();
            return true;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    public async Task<List<CurriculumnResultDto>> GetUserCurriculumn(int UserId)
    {
        await using NpgsqlConnection connection = db.CreateDataBaseConnection();

        await connection.OpenAsync();

        List<CurriculumnResultDto> CRR = new();

        await using (NpgsqlCommand command1 = new NpgsqlCommand("SELECT id, lesson_name, day_type, day_of_class, start_class, class_loc FROM curriculum WHERE userid = @userid ORDER BY CASE day_of_class WHEN 'شنبه' THEN 1 WHEN 'یکشنبه' THEN 2 WHEN 'دوشنبه' THEN 3 WHEN 'سه‌شنبه' THEN 4 WHEN 'چهارشنبه' THEN 5 WHEN 'پنجشنبه' THEN 6 WHEN 'جمعه' THEN 7 ELSE 8 END, start_class::INTEGER", connection))
        {
            command1.Parameters.AddWithValue("userid", UserId);

            await using (NpgsqlDataReader reader1 = await command1.ExecuteReaderAsync())
            {
                while (await reader1.ReadAsync())
                {
                    CRR.Add(new CurriculumnResultDto
                    {
                        Id = reader1.GetInt64(0),
                        lession_name = reader1.GetString(1),
                        week_type = reader1.GetString(2),
                        day_of_class = reader1.GetString(3),
                        start_class = reader1.GetString(4),
                        finish_class = (int.Parse(reader1.GetString(4)) + 2).ToString(),
                        class_loc = reader1.GetInt16(5)
                    });
                }
            }
        }
        return CRR;
    }

    public async Task<bool> AddAfterAddFirstCurriculumn(int UserId, CurriculumnDto curriculumnDto)
    {
        await using NpgsqlConnection connection = db.CreateDataBaseConnection();

        await connection.OpenAsync();

        await using NpgsqlTransaction transaction = await connection.BeginTransactionAsync();


        try
        {
            await using (NpgsqlCommand command1 = new NpgsqlCommand("SELECT 1 FROM users WHERE id = @userid FOR UPDATE", connection, transaction))
            {
                command1.Parameters.AddWithValue("userid", UserId);

                Object? IsFound = await command1.ExecuteScalarAsync();

                if (IsFound == null)
                {
                    throw new AppError(500, "ثبت نام نکرده اید");
                }
            }


            await using (NpgsqlCommand command2 = new NpgsqlCommand("SELECT 1 FROM curriculum WHERE userid = @userid AND day_of_class = @dayofclass AND start_class = @sart_class AND (day_type = @weektype OR day_type = 'کامل' OR @weektype = 'کامل') LIMIT 1", connection, transaction))
            {
                command2.Parameters.AddWithValue("userid", UserId);
                command2.Parameters.AddWithValue("dayofclass", curriculumnDto.day_of_class);
                command2.Parameters.AddWithValue("sart_class", curriculumnDto.start_class);
                command2.Parameters.AddWithValue("weektype", curriculumnDto.week_type);

                Object? isFound = await command2.ExecuteScalarAsync();

                if (isFound != null)
                {
                    throw new AppError(500, "این درس تداخل زمانی دارد");
                }
            }
            await using (NpgsqlCommand command3 = new NpgsqlCommand("INSERT INTO curriculum(userid, lesson_name, day_of_class, day_type, start_class, class_loc) VALUES(@userid, @lesson_name, @day_of_class, @week_type, @start_class, @class_loc)", connection, transaction))
            {
                command3.Parameters.AddWithValue("userid", UserId);
                command3.Parameters.AddWithValue("lesson_name", curriculumnDto.lession_name);
                command3.Parameters.AddWithValue("day_of_class", curriculumnDto.day_of_class);
                command3.Parameters.AddWithValue("week_type", curriculumnDto.week_type);
                command3.Parameters.AddWithValue("start_class", curriculumnDto.start_class);
                command3.Parameters.AddWithValue("class_loc", curriculumnDto.class_loc);

                int IsInserted = await command3.ExecuteNonQueryAsync();

                if (IsInserted == 0)
                {
                    throw new AppError(500, "مشکلی پیش امد. دوباره امتحان کنید");
                }
            }

            await transaction.CommitAsync();
            return true;
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }
}











